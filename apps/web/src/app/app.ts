import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ConsentService } from './core/consent/consent.service';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  template: `<header class="site-header"><nav aria-label="Navegación principal">
    <a class="brand" routerLink="/" aria-label="Inicio: mapa corporal"><span class="brand-mark">✳</span> ENTRENA<span class="brand-dot">.</span></a>
    <a routerLink="/">Mapa corporal</a><a routerLink="/guias">Guías</a><a routerLink="/herramientas">Herramientas</a><a routerLink="/mis-rutinas">Mis rutinas</a>
  </nav></header><router-outlet />
  <footer class="site-footer">
    <nav aria-label="Enlaces del sitio">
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
        <button type="button" class="preferences" (click)="consent.openPreferences()">Preferencias de cookies</button>
      }
    </nav>
    @if (consent.message()) { <p class="consent-message" role="status">{{ consent.message() }}</p> }
  </footer>`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  readonly consent = inject(ConsentService);
}
