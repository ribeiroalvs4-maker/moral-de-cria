import {BrandThemeConfig} from './types';

/**
 * Tokens de identidade visual da Moral de Cria.
 * Para adaptar este projeto a outra barbearia, altere apenas este arquivo.
 */
export const moralDeCriaTheme: BrandThemeConfig = {
  id: 'moral-de-cria',
  colors: {
    bgPrimary: '#07060A',
    bgSecondary: '#100D17',
    bgContrast: '#EEE9F8',
    textPrimary: '#F2F0EB',
    textMuted: '#ABA4BA',
    textContrast: '#101012',
    textContrastMuted: '#504E49',
    accent: '#C4A7F7',
  },
  typography: {
    displayFont: '"Big Shoulders Display", ui-sans-serif, system-ui, sans-serif',
    bodyFont: '"DM Sans", ui-sans-serif, system-ui, sans-serif',
    monoFont: '"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace',
  },
};
