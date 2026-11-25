import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, DOCUMENT, effect, inject, PLATFORM_ID, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  agua, caloriasMacros, imc, oneRm, TOOLS, type Activity, type CaloriesResult,
  type Goal, type Result, type Sex, type ToolSlug, type ValidationError
} from '@pagina-fitness/fitness-calculators';
import { NotFoundComponent } from '../muscle/not-found';
import { EDITORIAL } from './editorial';
import { HOME_CRUMB, SeoService } from '../../core/seo.service';
import { AdSlotComponent } from '../../shared/ad-slot/ad-slot';

type FieldKey = 'age' | 'weight' | 'height' | 'sex' | 'activity' | 'goal' | 'reps' | 'exerciseHours' | 'heat';
type NumberField = { key: FieldKey; label: string; kind: 'number'; min: number; max: number; step: string; inputmode: 'decimal' | 'numeric' };
type SelectField = { key: FieldKey; label: string; kind: 'select'; options: { value: string; label: string }[] };
type CheckField = { key: FieldKey; label: string; kind: 'checkbox' };
type Field = NumberField | SelectField | CheckField;
type Display =
  | { kind: 'imc'; value: Extract<ReturnType<typeof imc>, { ok: true }>['value'] }
  | { kind: 'calorias-macros'; value: CaloriesResult }
  | { kind: '1rm'; value: Extract<ReturnType<typeof oneRm>, { ok: true }>['value'] }
  | { kind: 'agua'; value: Extract<ReturnType<typeof agua>, { ok: true }>['value'] };

const age: NumberField = { key: 'age', label: 'Edad (años)', kind: 'number', min: 18, max: 100, step: '1', inputmode: 'numeric' };
const weight: NumberField = { key: 'weight', label: 'Peso (kg)', kind: 'number', min: 30, max: 300, step: 'any', inputmode: 'decimal' };
const height: NumberField = { key: 'height', label: 'Altura (cm)', kind: 'number', min: 120, max: 230, step: 'any', inputmode: 'decimal' };
const fields: Record<ToolSlug, Field[]> = {
  imc: [age, weight, height],
  'calorias-macros': [age, weight, height,
    { key: 'sex', label: 'Opción de la fórmula', kind: 'select', options: [
      { value: 'hombre', label: 'Hombre' }, { value: 'mujer', label: 'Mujer' }
    ] },
    { key: 'activity', label: 'Actividad habitual', kind: 'select', options: [
      { value: 'sedentario', label: 'Sedentaria' }, { value: 'ligero', label: 'Ligera' },
      { value: 'moderado', label: 'Moderada' }, { value: 'intenso', label: 'Intensa' },
      { value: 'muy-intenso', label: 'Muy intensa' }
    ] },
    { key: 'goal', label: 'Objetivo', kind: 'select', options: [
      { value: 'mantener', label: 'Mantener' }, { value: 'perder', label: 'Perder' }, { value: 'ganar', label: 'Ganar' }
    ] }
  ],
  '1rm': [
    { key: 'weight', label: 'Peso levantado (kg)', kind: 'number', min: 1, max: 500, step: 'any', inputmode: 'decimal' },
    { key: 'reps', label: 'Repeticiones', kind: 'number', min: 1, max: 12, step: '1', inputmode: 'numeric' }
  ],
  agua: [weight,
    { key: 'exerciseHours', label: 'Horas de ejercicio', kind: 'number', min: 0, max: 24, step: 'any', inputmode: 'decimal' },
    { key: 'heat', label: 'Añadir ajuste por calor', kind: 'checkbox' }
  ]
};
const isSex = (value: string): value is Sex => value === 'hombre' || value === 'mujer';
const isActivity = (value: string): value is Activity =>
  value === 'sedentario' || value === 'ligero' || value === 'moderado' || value === 'intenso' || value === 'muy-intenso';
const isGoal = (value: string): value is Goal => value === 'mantener' || value === 'perder' || value === 'ganar';

@Component({
  selector: 'app-tool-page',
  imports: [FormsModule, RouterLink, NotFoundComponent, AdSlotComponent],
  templateUrl: './tool-page.html',
  styleUrl: './tool-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ToolPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly platform = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly params = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  readonly tool = computed(() => TOOLS.find(item => item.slug === this.params().get('slug')));
  readonly editorial = computed(() => {
    const tool = this.tool();
    return tool ? EDITORIAL[tool.slug] : undefined;
  });
  readonly fields = computed(() => {
    const tool = this.tool();
    return tool ? fields[tool.slug] : [];
  });
  readonly tools = TOOLS;
  readonly values = signal<Partial<Record<FieldKey, string>>>({});
  readonly errors = signal<ValidationError[]>([]);
  readonly result = signal<Display | null>(null);

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const tool = this.tool();
      this.values.set({});
      this.errors.set([]);
      this.result.set(null);
      if (!tool) return;
      const path = `/herramientas/${tool.slug}`;
      seo.apply({
        path, title: tool.name,
        description: `${tool.description} Conoce cómo se calcula, sus limitaciones y cómo interpretar el resultado como una referencia orientativa.`,
        breadcrumbs: [HOME_CRUMB, { name: 'Herramientas', path: '/herramientas' }, { name: tool.name, path }]
      });
    });
  }

  setValue(key: FieldKey, value: string): void {
    this.values.update(values => ({ ...values, [key]: value }));
    this.result.set(null);
    this.errors.update(errors => errors.filter(error => error.field !== key && error.field !== 'macros'));
  }

  errorFor(field: string): string {
    return this.errors().find(error => error.field === field)?.message ?? '';
  }

  private number(key: FieldKey): number {
    const value = this.values()[key];
    return value === undefined || value.trim() === '' ? NaN : Number(value);
  }

  private accept<T>(result: Result<T>, makeDisplay: (value: T) => Display): void {
    if (!result.ok) {
      this.errors.set(result.errors);
    } else {
      this.result.set(makeDisplay(result.value));
    }
  }

  calculate(): void {
    const tool = this.tool();
    if (!tool) return;
    this.errors.set([]);
    this.result.set(null);
    const weight = this.number('weight');
    const body = { age: this.number('age'), weight, height: this.number('height') };
    switch (tool.slug) {
      case 'imc':
        this.accept(imc(body), value => ({ kind: 'imc', value }));
        break;
      case 'calorias-macros': {
        const { sex = '', activity = '', goal = '' } = this.values();
        const errors: ValidationError[] = [];
        if (!isSex(sex)) errors.push({ field: 'sex', message: 'Selecciona una opción.' });
        if (!isActivity(activity)) errors.push({ field: 'activity', message: 'Selecciona una actividad.' });
        if (!isGoal(goal)) errors.push({ field: 'goal', message: 'Selecciona un objetivo.' });
        if (!isSex(sex) || !isActivity(activity) || !isGoal(goal)) {
          const bodyResult = imc(body);
          this.errors.set([...(!bodyResult.ok ? bodyResult.errors : []), ...errors]);
          break;
        }
        this.accept(caloriasMacros({ ...body, sex, activity, goal }), value => ({ kind: 'calorias-macros', value }));
        break;
      }
      case '1rm':
        this.accept(oneRm({ weight, reps: this.number('reps') }), value => ({ kind: '1rm', value }));
        break;
      case 'agua':
        this.accept(agua({ weight, exerciseHours: this.number('exerciseHours'), heat: this.values().heat === 'true' }),
          value => ({ kind: 'agua', value }));
        break;
    }
  }

  decimal(value: number): string {
    return value.toFixed(1).replace('.', ',');
  }

  print(): void {
    if (isPlatformBrowser(this.platform)) this.document.defaultView?.print();
  }
}
