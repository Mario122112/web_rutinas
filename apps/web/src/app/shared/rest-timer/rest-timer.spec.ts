import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { RestTimerComponent } from './rest-timer';

describe('RestTimerComponent', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('cuenta con hora de fin, pausa, reinicia y anuncia al terminar', () => {
    const fixture = TestBed.createComponent(RestTimerComponent);
    fixture.componentRef.setInput('seconds', 90);
    fixture.detectChanges();
    const timer = fixture.componentInstance;
    expect(timer.remaining()).toBe(90);
    timer.start();
    vi.advanceTimersByTime(6000);
    expect(timer.remaining()).toBe(84);
    timer.pause();
    vi.advanceTimersByTime(5000);
    expect(timer.remaining()).toBe(84);
    timer.start();
    vi.setSystemTime(Date.now() + 55_000);
    vi.advanceTimersByTime(250);
    expect(timer.remaining()).toBe(29);
    expect(timer.announcement()).toContain('30 segundos');
    vi.advanceTimersByTime(29_000);
    expect(timer.remaining()).toBe(0);
    expect(timer.running()).toBe(false);
    expect(timer.announcement()).toBe('Descanso terminado.');
    timer.reset();
    expect(timer.remaining()).toBe(90);
    timer.start();
    fixture.destroy();
    expect(vi.getTimerCount()).toBe(0);
  });
});
