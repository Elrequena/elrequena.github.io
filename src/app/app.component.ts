import { Component, signal, effect, HostBinding, ChangeDetectionStrategy } from '@angular/core';
import { CircuitBackgroundComponent } from './components/circuit-background/circuit-background.component';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { ProjectCardComponent, Project } from './components/project-card/project-card.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CircuitBackgroundComponent,
    HeaderComponent,
    HeroComponent,
    ProjectCardComponent,
    FooterComponent,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  darkMode = signal(this.getInitialTheme());

  @HostBinding('attr.data-theme')
  get themeAttr() {
    return this.darkMode() ? 'dark' : 'light';
  }

  projects = signal<Project[]>([
    {
      name: 'Code Editor',
      description: 'Editor rápido de código TypeScript',
      url: 'https://elrequena.github.io/code-editor',
      icon: 'code',
      gradient: 'var(--gradient-1)',
      status: 'Completado'
    },
    {
      name: 'Json to Pixel Studio',
      description: 'Generador de imágenes a partir de JSON',
      url: 'https://elrequena.github.io/json-to-pixel-studio',
      icon: 'canvas',
      gradient: 'var(--gradient-2)',
      status: 'Completado'
    },
    {
      name: 'Markdown Viewer',
      description: 'Visualizador de Markdown en tiempo real',
      url: 'https://elrequena.github.io/markdown-viewer',
      icon: 'document',
      gradient: 'var(--gradient-3)',
      status: 'Completado'
    },
    {
      name: 'Express Galery',
      description: 'Composiciones dinámicas con imágenes y videos de carpetas locales',
      url: 'https://elrequena.github.io/express-galery/',
      icon: 'gallery',
      gradient: 'var(--gradient-2)',
      status: 'Completado'
    },
    {
      name: 'Piano Flow',
      description: 'Práctica de piano visual: carga un MIDI o JSON y mira caer las notas sobre el teclado',
      url: 'https://elrequena.github.io/piano-flow/',
      icon: 'piano',
      gradient: 'var(--gradient-3)',
      status: 'Completado'
    },
    {
      name: 'MIDI Hand Splitter',
      description: 'Separa un MIDI de piano en mano izquierda y derecha usando IA',
      url: 'https://elrequena.github.io/midi-hand-splitter/',
      icon: 'hands',
      gradient: 'var(--gradient-1)',
      status: 'Completado'
    },
  ]);

  constructor() {
    effect(() => {
      const theme = this.darkMode() ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('theme', theme);
    });
  }

  toggleTheme(): void {
    this.darkMode.update(v => !v);
  }

  private getInitialTheme(): boolean {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
}
