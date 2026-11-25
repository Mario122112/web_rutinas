import { Component, DOCUMENT, inject, PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EXERCISES, GROUPS } from '@pagina-fitness/exercise-data';
import { StorageService, STORAGE_KEY } from './storage.service';

@Component({ template: '' })
class StorageHost { readonly storage = inject(StorageService); }

describe('StorageService', () => {
  beforeEach(() => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('fitness.level.v1');
  });

  async function create() {
    const fixture = TestBed.createComponent(StorageHost);
    fixture.detectChanges();
    await fixture.whenStable();
    return fixture.componentInstance.storage;
  }

  it('guarda nivel, favoritos y ejercicios con esquema versionado', async () => {
    const service = await create();
    const exercise = EXERCISES[0];
    const routine = { group: exercise.primaryGroup, modality: exercise.modality };
    service.setLevel('advanced');
    service.toggleFavorite(routine);
    service.toggleCompleted({ ...routine, exercise: exercise.slug });
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '')).toEqual({
      version: 1, level: 'advanced', favorites: [routine], completed: [{ ...routine, exercise: exercise.slug }]
    });
  });

  it('recupera datos válidos y el nivel de la entrega anterior', async () => {
    const exercise = EXERCISES[0];
    const routine = { group: exercise.primaryGroup, modality: exercise.modality };
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      version: 1, level: 'advanced', favorites: [routine], completed: [{ ...routine, exercise: exercise.slug }]
    }));
    const service = await create();
    expect(service.level()).toBe('advanced');
    expect(service.isFavorite(routine)).toBe(true);
    expect(service.isCompleted({ ...routine, exercise: exercise.slug })).toBe(true);
  });

  it('recupera el nivel anterior cuando todavía no hay esquema nuevo', async () => {
    localStorage.setItem('fitness.level.v1', 'beginner');
    const service = await create();
    expect(service.level()).toBe('beginner');
  });

  for (const raw of ['{', JSON.stringify({ version: 2, level: 'advanced', favorites: [], completed: [] })]) {
    it(`descarta datos corruptos o incompatibles: ${raw}`, async () => {
      localStorage.setItem(STORAGE_KEY, raw);
      const service = await create();
      expect(service.level()).toBe('intermediate');
      expect(service.favorites()).toEqual([]);
      expect(service.completed()).toEqual([]);
      expect(service.message()).toContain('no son válidos');
    });
  }

  it('ignora slugs inexistentes y sincroniza los cambios de otras pestañas', async () => {
    const valid = { group: GROUPS[0].slug, modality: 'home' };
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      version: 1, level: 'beginner', favorites: [valid, { group: 'inexistente', modality: 'home' }],
      completed: [{ ...valid, exercise: 'inexistente' }]
    }));
    const service = await create();
    expect(service.favorites()).toEqual([valid]);
    expect(service.completed()).toEqual([]);
    const newValue = JSON.stringify({ version: 1, level: 'advanced', favorites: [], completed: [] });
    window.dispatchEvent(new StorageEvent('storage', { key: STORAGE_KEY, newValue, storageArea: localStorage }));
    expect(service.level()).toBe('advanced');
    expect(service.favorites()).toEqual([]);
  });

  it('no accede al navegador al guardar en SSR', () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: PLATFORM_ID, useValue: 'server' },
        { provide: DOCUMENT, useValue: { get defaultView(): never { throw new Error('Acceso al navegador en SSR'); } } }
      ]
    });
    const service = TestBed.inject(StorageService);
    expect(() => service.setLevel('advanced')).not.toThrow();
    expect(service.level()).toBe('advanced');
    expect(service.message()).toBe('');
  });
});
