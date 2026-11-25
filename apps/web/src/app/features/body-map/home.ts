import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SeoService } from '../../core/seo.service';
import { BodyMapComponent } from './body-map';
import { RouterLink } from '@angular/router';
import { AdSlotComponent } from '../../shared/ad-slot/ad-slot';

@Component({
  selector: 'app-home',
  imports: [BodyMapComponent, RouterLink, AdSlotComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="page">
      <section class="home-hero">
        <div>
          <span class="hero-kicker">Entrena con intención</span>
          <h1>Conoce tu cuerpo.<br><em>Entrena a tu manera.</em></h1>
          <p>Encuentra ejercicios por grupo muscular, aprende la técnica y construye una rutina que se adapte a ti.</p>
          <a class="hero-link" href="#map-title">Explorar el cuerpo <span aria-hidden="true">↓</span></a>
        </div>
        <div class="hero-aside" aria-hidden="true"><span>ENTRENA<br>MEJOR.</span><small>Un movimiento cada vez.</small></div>
      </section>
      <app-body-map />
      <section class="home-note">
        <h2>Explora los grupos musculares</h2>
        <p>La lista y el mapa permiten consultar cada grupo desde distintas perspectivas. En sus fichas encontrarás ejercicios y orientaciones para adaptar la práctica a tu experiencia.</p>
      </section>
      <app-ad-slot placement="home" format="rectangle" />
      <section class="home-note">
        <h2>Planifica con tranquilidad</h2>
        <p>Comienza con movimientos que puedas controlar y presta atención al descanso. Consulta nuestras <a routerLink="/herramientas">herramientas</a> para obtener estimaciones orientativas. Consulta con un profesional antes de empezar una rutina.</p>
      </section>
    </main>
  `
})
export class Home {
  constructor() {
    inject(SeoService).apply({
      path: '/',
      title: 'Mapa corporal y grupos musculares',
      description: 'Explora el mapa corporal de frente y espalda, conoce los grupos musculares y consulta rutinas y herramientas orientativas de entrenamiento.'
    });
  }
}
