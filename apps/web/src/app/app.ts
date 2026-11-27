import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ConsentService } from './core/consent/consent.service';
import { Activity, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, LucideAngularModule],
  template: `<header class="site-header border-b border-[#26262F]">
    <nav class="mx-auto flex max-w-[74rem] flex-wrap items-center gap-x-6 gap-y-3 px-4 py-5" aria-label="Navegación principal">
    <a class="mr-auto flex items-center gap-2 text-lg font-bold tracking-tight text-[#F5F5F7] no-underline" routerLink="/" aria-label="Inicio: mapa corporal"><span class="grid h-9 w-9 place-items-center rounded-xl bg-[#C6FF3D] text-[#0B0B0F]"><lucide-icon [img]="activity" [size]="20" aria-hidden="true" /></span> ENTRENA<span class="-ml-2 text-[#C6FF3D]">.</span></a>
    <div class="flex w-full flex-wrap gap-x-5 gap-y-2 text-sm font-semibold sm:w-auto">
      <a class="text-[#9A9AA5] no-underline hover:text-[#C6FF3D]" routerLink="/">Mapa corporal</a><a class="text-[#9A9AA5] no-underline hover:text-[#C6FF3D]" routerLink="/guias">Guías</a><a class="text-[#9A9AA5] no-underline hover:text-[#C6FF3D]" routerLink="/herramientas">Herramientas</a><a class="text-[#9A9AA5] no-underline hover:text-[#C6FF3D]" routerLink="/mis-rutinas">Mis rutinas</a>
    </div>
  </nav></header><router-outlet />
  <footer class="site-footer border-t border-[#26262F] bg-[#16161D]">
    <nav class="mx-auto flex max-w-[74rem] flex-wrap gap-x-6 gap-y-3 px-4 py-10 text-sm" aria-label="Enlaces del sitio">
      <a routerLink="/herramientas">Calculadoras y herramientas</a>
      <a routerLink="/guias">Guías de entrenamiento</a>
      <a routerLink="/sobre-nosotros">Sobre nosotros</a>
      <a routerLink="/contacto">Contacto</a>
      <a routerLink="/aviso-legal">Aviso legal</a>
      <a routerLink="/politica-privacidad">Política de privacidad</a>
      <a routerLink="/politica-cookies">Política de cookies</a>
      <a routerLink="/musculo/pecho">Rutinas de pecho</a>
      <a routerLink="/musculo/dorsales">Rutinas de dorsales</a>
      <a routerLink="/musculo/hombros">Rutinas de hombros</a>
      <a routerLink="/musculo/abdominales">Rutinas de abdominales</a>
      <a routerLink="/musculo/gluteos">Rutinas de glúteos</a>
      <a routerLink="/musculo/cuadriceps">Rutinas de cuádriceps</a>
      @if (consent.preferencesAvailable()) {
        <button type="button" class="preferences border-0 bg-transparent p-0 text-[#C6FF3D] underline" (click)="consent.openPreferences()">Preferencias de cookies</button>
      }
    </nav>
    @if (consent.message()) { <p class="mx-auto max-w-[74rem] px-4 pb-4" role="status">{{ consent.message() }}</p> }
  </footer>`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  readonly activity = Activity;
  readonly consent = inject(ConsentService);
}
