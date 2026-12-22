import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, signal } from '@angular/core';
import { ES_CL, EN, PT } from './translations';

export type Lang = 'es-CL' | 'pt' | 'en';

export interface LangOption {
  code: Lang;
  /** Nombre del idioma en su propio idioma. */
  label: string;
  short: string;
}

export const LANGS: LangOption[] = [
  { code: 'es-CL', label: 'Español (Chile)', short: 'ES' },
  { code: 'pt', label: 'Português', short: 'PT' },
  { code: 'en', label: 'English', short: 'EN' },
];

/** Texto con traducciones opcionales: lo que falte cae al español de Chile. */
export interface I18nText {
  es: string;
  pt?: string;
  en?: string;
}

const DICTS: Record<Lang, Record<string, string>> = { 'es-CL': ES_CL, pt: PT, en: EN };
const STORAGE_KEY = 'marco-polo.lang';
const DEFAULT_LANG: Lang = 'es-CL';

function isLang(v: unknown): v is Lang {
  return LANGS.some((l) => l.code === v);
}

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly doc = inject(DOCUMENT);
  readonly langs = LANGS;
  readonly lang = signal<Lang>(this.initial());

  constructor() {
    effect(() => {
      const l = this.lang();
      this.doc.documentElement.lang = l;
      try {
        localStorage.setItem(STORAGE_KEY, l);
      } catch {
        /* almacenamiento no disponible: se ignora */
      }
    });
  }

  set(lang: Lang): void {
    this.lang.set(lang);
  }

  /** Traduce una clave de la interfaz; sustituye {param}. */
  t(key: string, params?: Record<string, string | number>): string {
    const dict = DICTS[this.lang()];
    let s = dict[key] ?? ES_CL[key as keyof typeof ES_CL] ?? key;
    if (params) for (const [k, v] of Object.entries(params)) s = s.split(`{${k}}`).join(String(v));
    return s;
  }

  /** Elige el texto del idioma activo en contenidos de datos (carta). */
  text(v: I18nText | string): string {
    if (typeof v === 'string') return v;
    const l = this.lang();
    return (l === 'pt' ? v.pt : l === 'en' ? v.en : v.es) ?? v.es;
  }

  /** Pesos chilenos con separador de miles chileno (p. ej. $11.500) en todos los idiomas. */
  clp(n: number): string {
    // Formato manual: Intl en es omite el punto en cifras de 4 dígitos (4900) y la carta usa 4.900.
    return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  private initial(): Lang {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (isLang(v)) return v;
    } catch {
      /* ignorar */
    }
    return DEFAULT_LANG;
  }
}
