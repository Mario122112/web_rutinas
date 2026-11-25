import { isPlatformBrowser } from '@angular/common';
import { afterNextRender, computed, DestroyRef, DOCUMENT, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { getExercise, getGroup, type Level, type Modality } from '@pagina-fitness/exercise-data';

export interface RoutineKey { readonly group: string; readonly modality: Modality }
export interface CompletedExercise extends RoutineKey { readonly exercise: string }
interface UserState {
  version: 1;
  level: Level;
  favorites: RoutineKey[];
  completed: CompletedExercise[];
}

export const STORAGE_KEY = 'pf:v1:state';
const LEGACY_LEVEL_KEY = 'fitness.level.v1';
const emptyState = (): UserState => ({ version: 1, level: 'intermediate', favorites: [], completed: [] });
const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const isLevel = (value: unknown): value is Level => value === 'beginner' || value === 'intermediate' || value === 'advanced';
const isModality = (value: unknown): value is Modality => value === 'home' || value === 'gym';
const sameRoutine = (a: RoutineKey, b: RoutineKey): boolean => a.group === b.group && a.modality === b.modality;

function parseState(raw: string): UserState | undefined {
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return undefined;
  }
  if (!isRecord(value) || value['version'] !== 1 || !isLevel(value['level']) ||
      !Array.isArray(value['favorites']) || !Array.isArray(value['completed'])) return undefined;
  const favorites: RoutineKey[] = [];
  const completed: CompletedExercise[] = [];
  for (const item of value['favorites']) {
    if (!isRecord(item) || typeof item['group'] !== 'string' || !isModality(item['modality'])) return undefined;
    const key = { group: item['group'], modality: item['modality'] };
    if (getGroup(key.group) && !favorites.some(existing => sameRoutine(existing, key))) favorites.push(key);
  }
  for (const item of value['completed']) {
    if (!isRecord(item) || typeof item['group'] !== 'string' || !isModality(item['modality']) || typeof item['exercise'] !== 'string') return undefined;
    const key = { group: item['group'], modality: item['modality'], exercise: item['exercise'] };
    const exercise = getExercise(key.exercise);
    if (getGroup(key.group) && exercise?.primaryGroup === key.group && exercise.modality === key.modality &&
        !completed.some(existing => sameRoutine(existing, key) && existing.exercise === key.exercise)) completed.push(key);
  }
  return { version: 1, level: value['level'], favorites, completed };
}

@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly platform = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly state = signal<UserState>(emptyState());
  private readonly messageState = signal('');
  readonly level = computed(() => this.state().level);
  readonly favorites = computed<readonly RoutineKey[]>(() => this.state().favorites);
  readonly completed = computed<readonly CompletedExercise[]>(() => this.state().completed);
  readonly message = this.messageState.asReadonly();

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platform)) return;
      try {
        const view = this.document.defaultView;
        if (!view) throw new Error('Navegador no disponible');
        const storage = view.localStorage;
        const saved = storage.getItem(STORAGE_KEY);
        if (saved !== null) {
          this.load(saved);
        } else {
          const legacy = storage.getItem(LEGACY_LEVEL_KEY);
          if (legacy !== null && isLevel(legacy)) this.state.update(state => ({ ...state, level: legacy }));
        }
        const listener = (event: StorageEvent): void => {
          if (event.storageArea !== storage || (event.key !== STORAGE_KEY && event.key !== null)) return;
          if (event.newValue === null) {
            this.state.set(emptyState());
            this.messageState.set('');
          } else {
            this.load(event.newValue);
          }
        };
        view.addEventListener('storage', listener);
        this.destroyRef.onDestroy(() => view.removeEventListener('storage', listener));
      } catch {
        this.messageState.set('No se pudieron leer los datos guardados en este navegador.');
      }
    });
  }

  private load(raw: string): void {
    const parsed = parseState(raw);
    this.state.set(parsed ?? emptyState());
    this.messageState.set(parsed ? '' : 'Los datos guardados no son válidos; se han usado los valores iniciales.');
  }

  private save(): void {
    if (!isPlatformBrowser(this.platform)) return;
    try {
      const storage = this.document.defaultView?.localStorage;
      if (!storage) throw new Error('Almacenamiento no disponible');
      storage.setItem(STORAGE_KEY, JSON.stringify(this.state()));
      this.messageState.set('');
    } catch {
      this.messageState.set('No se pudieron guardar los cambios en este navegador.');
    }
  }

  setLevel(level: Level): void {
    this.state.update(state => ({ ...state, level }));
    this.save();
  }

  isFavorite(key: RoutineKey): boolean {
    return this.state().favorites.some(item => sameRoutine(item, key));
  }

  toggleFavorite(key: RoutineKey): void {
    this.state.update(state => ({
      ...state,
      favorites: this.isFavorite(key) ? state.favorites.filter(item => !sameRoutine(item, key)) : [...state.favorites, key]
    }));
    this.save();
  }

  isCompleted(key: CompletedExercise): boolean {
    return this.state().completed.some(item => sameRoutine(item, key) && item.exercise === key.exercise);
  }

  toggleCompleted(key: CompletedExercise): void {
    this.state.update(state => ({
      ...state,
      completed: this.isCompleted(key)
        ? state.completed.filter(item => !(sameRoutine(item, key) && item.exercise === key.exercise))
        : [...state.completed, key]
    }));
    this.save();
  }

  resetProgress(key: RoutineKey): void {
    this.state.update(state => ({ ...state, completed: state.completed.filter(item => !sameRoutine(item, key)) }));
    this.save();
  }
}
