export type ToneKey = 'violet' | 'coral' | 'mint' | 'sky' | 'amber' | 'magenta';

export interface ToneToken {
  id: ToneKey;
  label: string;
  hex: string;
  pastelHex: string;
  inkHex: string;
  solid: string;
  pastel: string;
  ink: string;
  darkInk: string;
  darkPastel: string;
  border: string;
  hoverBorder: string;
  surface: string;
  dot: string;
  railGradient: string;
  chartStroke: string;
  chartFillStart: string;
  chartFillEnd: string;
}

export const TONE_ORDER: ToneKey[] = [
  'violet',
  'coral',
  'mint',
  'sky',
  'amber',
  'magenta',
];

export const TONES: Record<ToneKey, ToneToken> = {
  violet: {
    id: 'violet',
    label: 'Violet',
    hex: '#6D28D9',
    pastelHex: '#EDE9FE',
    inkHex: '#4C1D95',
    solid: 'bg-[#6D28D9] text-white border-[#6D28D9]',
    pastel: 'bg-[#F3EEFF] text-[#4C1D95] border-[#DDD6FE]',
    ink: 'text-[#5B21B6]',
    darkInk: 'text-[#C4B5FD]',
    darkPastel: 'bg-[#6D28D9]/20 text-[#DDD6FE] border-[#7C3AED]/40',
    border: 'border-[#DDD6FE]',
    hoverBorder: 'hover:border-[#6D28D9]/60',
    surface: 'bg-[#FAF7FF]',
    dot: 'bg-[#6D28D9]',
    railGradient: 'from-[#6D28D9] to-[#8B5CF6]',
    chartStroke: '#7C3AED',
    chartFillStart: 'rgba(124, 58, 237, 0.28)',
    chartFillEnd: 'rgba(124, 58, 237, 0.01)',
  },
  coral: {
    id: 'coral',
    label: 'Coral',
    hex: '#E11D48',
    pastelHex: '#FFE4E6',
    inkHex: '#9F1239',
    solid: 'bg-[#E11D48] text-white border-[#E11D48]',
    pastel: 'bg-[#FFF1F2] text-[#9F1239] border-[#FECDD3]',
    ink: 'text-[#BE123C]',
    darkInk: 'text-[#FDA4AF]',
    darkPastel: 'bg-[#E11D48]/20 text-[#FECDD3] border-[#F43F5E]/40',
    border: 'border-[#FECDD3]',
    hoverBorder: 'hover:border-[#E11D48]/60',
    surface: 'bg-[#FFF5F6]',
    dot: 'bg-[#E11D48]',
    railGradient: 'from-[#E11D48] to-[#FB7185]',
    chartStroke: '#F43F5E',
    chartFillStart: 'rgba(244, 63, 94, 0.26)',
    chartFillEnd: 'rgba(244, 63, 94, 0.01)',
  },
  mint: {
    id: 'mint',
    label: 'Mint',
    hex: '#059669',
    pastelHex: '#D1FAE5',
    inkHex: '#065F46',
    solid: 'bg-[#059669] text-white border-[#059669]',
    pastel: 'bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0]',
    ink: 'text-[#047857]',
    darkInk: 'text-[#6EE7B7]',
    darkPastel: 'bg-[#059669]/20 text-[#A7F3D0] border-[#10B981]/40',
    border: 'border-[#A7F3D0]',
    hoverBorder: 'hover:border-[#059669]/60',
    surface: 'bg-[#F2FCF8]',
    dot: 'bg-[#059669]',
    railGradient: 'from-[#059669] to-[#34D399]',
    chartStroke: '#10B981',
    chartFillStart: 'rgba(16, 185, 129, 0.26)',
    chartFillEnd: 'rgba(16, 185, 129, 0.01)',
  },
  sky: {
    id: 'sky',
    label: 'Sky',
    hex: '#0284C7',
    pastelHex: '#E0F2FE',
    inkHex: '#075985',
    solid: 'bg-[#0284C7] text-white border-[#0284C7]',
    pastel: 'bg-[#F0F9FF] text-[#075985] border-[#BAE6FD]',
    ink: 'text-[#0369A1]',
    darkInk: 'text-[#7DD3FC]',
    darkPastel: 'bg-[#0284C7]/20 text-[#BAE6FD] border-[#38BDF8]/40',
    border: 'border-[#BAE6FD]',
    hoverBorder: 'hover:border-[#0284C7]/60',
    surface: 'bg-[#F3FAFF]',
    dot: 'bg-[#0284C7]',
    railGradient: 'from-[#0284C7] to-[#38BDF8]',
    chartStroke: '#0EA5E9',
    chartFillStart: 'rgba(14, 165, 233, 0.28)',
    chartFillEnd: 'rgba(14, 165, 233, 0.01)',
  },
  amber: {
    id: 'amber',
    label: 'Amber',
    hex: '#D97706',
    pastelHex: '#FEF3C7',
    inkHex: '#92400E',
    solid: 'bg-[#D97706] text-white border-[#D97706]',
    pastel: 'bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]',
    ink: 'text-[#B45309]',
    darkInk: 'text-[#FCD34D]',
    darkPastel: 'bg-[#D97706]/20 text-[#FDE68A] border-[#F59E0B]/40',
    border: 'border-[#FDE68A]',
    hoverBorder: 'hover:border-[#D97706]/60',
    surface: 'bg-[#FFFCF0]',
    dot: 'bg-[#D97706]',
    railGradient: 'from-[#D97706] to-[#FBBF24]',
    chartStroke: '#F59E0B',
    chartFillStart: 'rgba(245, 158, 11, 0.28)',
    chartFillEnd: 'rgba(245, 158, 11, 0.01)',
  },
  magenta: {
    id: 'magenta',
    label: 'Magenta',
    hex: '#C026D3',
    pastelHex: '#FAE8FF',
    inkHex: '#86198F',
    solid: 'bg-[#C026D3] text-white border-[#C026D3]',
    pastel: 'bg-[#FDF4FF] text-[#86198F] border-[#F5D0FE]',
    ink: 'text-[#A21CAF]',
    darkInk: 'text-[#F0ABFC]',
    darkPastel: 'bg-[#C026D3]/20 text-[#F5D0FE] border-[#E879F9]/40',
    border: 'border-[#F5D0FE]',
    hoverBorder: 'hover:border-[#C026D3]/60',
    surface: 'bg-[#FEF7FF]',
    dot: 'bg-[#C026D3]',
    railGradient: 'from-[#C026D3] to-[#E879F9]',
    chartStroke: '#D946EF',
    chartFillStart: 'rgba(217, 70, 239, 0.26)',
    chartFillEnd: 'rgba(217, 70, 239, 0.01)',
  },
};

export const CAPABILITY_TONE_MAP: Record<string, ToneKey> = {
  'qr-based-technology': 'violet',
  'digital-identity-solutions': 'sky',
  'biometric-technology': 'mint',
  'gps-tracking-solutions': 'amber',
  'smart-workplace-devices': 'coral',
  'educational-hardware': 'magenta',
  'smart-security-devices': 'violet',
  'gps-mobility-hardware': 'sky',
  'consumer-electronics': 'coral',
  'industrial-iot-devices': 'mint',
  'corporate-offices': 'violet',
  schools: 'sky',
  colleges: 'magenta',
  'educational-institutions': 'coral',
  transportation: 'amber',
  industries: 'mint',
  consumers: 'coral',
};

export function getTone(keyOrIndex: ToneKey | number): ToneToken {
  if (typeof keyOrIndex === 'number') {
    const idx = Math.abs(keyOrIndex) % TONE_ORDER.length;
    return TONES[TONE_ORDER[idx]];
  }
  return TONES[keyOrIndex] ?? TONES.violet;
}

export function getCapabilityTone(slugOrIndex: string | number): ToneToken {
  if (typeof slugOrIndex === 'string') {
    const key = CAPABILITY_TONE_MAP[slugOrIndex];
    if (key) return TONES[key];
    let hash = 0;
    for (let i = 0; i < slugOrIndex.length; i++) {
      hash = (hash * 31 + slugOrIndex.charCodeAt(i)) | 0;
    }
    return getTone(hash);
  }
  return getTone(slugOrIndex);
}

export const CHART_PALETTE_HEX = TONE_ORDER.map((key) => TONES[key].hex);

export const SPECTRUM_GRADIENT_TEXT = 'spectrum-text';

export const SPECTRUM_GRADIENT_LIGHT_TEXT = 'spectrum-text-light';

export const SPECTRUM_RAIL_GRADIENT =
  'bg-gradient-to-b from-[#6D28D9] via-[#E11D48] via-[#D97706] via-[#059669] to-[#0284C7]';

export const STUDIO_SURFACES = {
  alabaster: '#F7F7F5',
  studioWhite: '#FFFFFF',
  anodizedGraphite: '#121215',
  anodizedCard: '#18181C',
  hairlineLight: 'border-black/10',
  hairlineDark: 'border-white/10',
} as const;
