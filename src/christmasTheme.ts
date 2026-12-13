import { useState, useEffect } from 'react';

export type SeasonalTheme = 'normal' | 'christmas' | 'newyear';

export interface SeasonalThemeState {
  theme: SeasonalTheme;
  /** Ano celebrado durante o tema de Ano Novo (ex: 2027 entre 30/12/2026 e 04/01/2027) */
  celebrationYear: number;
}

/**
 * Calcula o tema sazonal automático para a data informada:
 * - Natal: 1º a 27 de dezembro (todos os anos)
 * - Ano Novo: 30 de dezembro a 4 de janeiro (todos os anos, ajustando o ano automaticamente)
 * - Normal: demais dias do ano (incluindo 28 e 29 de dezembro e a partir de 5 de janeiro)
 */
export function getSeasonalThemeForDate(date: Date = new Date()): SeasonalThemeState {
  const year = date.getFullYear();
  const month = date.getMonth(); // 0 = Janeiro ... 11 = Dezembro
  const day = date.getDate();

  // Natal: 1º a 27 de dezembro
  if (month === 11 && day >= 1 && day <= 27) {
    return { theme: 'christmas', celebrationYear: year };
  }

  // Ano Novo: 30 e 31 de dezembro -> celebra o próximo ano (year + 1)
  if (month === 11 && day >= 30) {
    return { theme: 'newyear', celebrationYear: year + 1 };
  }

  // Ano Novo: 1º a 4 de janeiro -> celebra o ano que acabou de iniciar (year)
  if (month === 0 && day <= 4) {
    return { theme: 'newyear', celebrationYear: year };
  }

  return { theme: 'normal', celebrationYear: year };
}

function getResolvedSeasonalState(): SeasonalThemeState {
  const now = new Date();
  const automatic = getSeasonalThemeForDate(now);

  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const override = (params.get('tema') ?? params.get('natal') ?? '').toLowerCase();

    if (override === '1' || override === 'true' || override === 'natal' || override === 'christmas') {
      return { theme: 'christmas', celebrationYear: now.getFullYear() };
    }
    if (override === 'anonovo' || override === 'newyear' || override === 'reveillon') {
      const previewYear = now.getMonth() >= 6 ? now.getFullYear() + 1 : now.getFullYear();
      return { theme: 'newyear', celebrationYear: previewYear };
    }
    if (override === '0' || override === 'false' || override === 'normal') {
      return { theme: 'normal', celebrationYear: now.getFullYear() };
    }
  }

  return automatic;
}

/**
 * Hook que retorna o tema sazonal ativo ('christmas' | 'newyear' | 'normal')
 * e o ano celebrado no Ano Novo, atualizando automaticamente na virada de dia.
 */
export function useSeasonalTheme(): SeasonalThemeState {
  const [state, setState] = useState<SeasonalThemeState>(() => getResolvedSeasonalState());

  useEffect(() => {
    const syncTheme = () => {
      const next = getResolvedSeasonalState();
      setState((prev) =>
        prev.theme !== next.theme || prev.celebrationYear !== next.celebrationYear ? next : prev
      );
    };

    syncTheme();
    const interval = window.setInterval(syncTheme, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return state;
}
