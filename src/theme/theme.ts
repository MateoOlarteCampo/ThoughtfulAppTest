const fonts = {
  regular: 'Inter-Regular',
  semibold: 'Inter-SemiBold',
  display: 'BricolageGrotesque-Bold',
};

export const lightTheme = {
  colors: {
    background: '#FFF4EE',
    surface: '#FFFFFF',
    text: '#2B1B14',
    muted: '#6E5A50',
    border: '#EBD9CF',
    control: '#97816F',
    accent: '#ED470F',
    action: '#BF3409',
    onAction: '#FFFFFF',
    tint: '#FFE3D6',
    expired: '#9B1C31',
    expiredTint: '#FCE4E7',
    soon: '#7A5000',
    soonTint: '#FFEFC7',
    ok: '#1F6B45',
    okTint: '#DDF1E4',
  },
  fonts,
};

export type AppTheme = typeof lightTheme;

export const darkTheme: AppTheme = {
  colors: {
    background: '#1A120F',
    surface: '#271C17',
    text: '#F8EAE2',
    muted: '#C4ADA2',
    border: '#43322A',
    control: '#95796B',
    accent: '#FF7A47',
    action: '#FF9166',
    onAction: '#2A0F04',
    tint: '#4A2415',
    expired: '#FF9DAA',
    expiredTint: '#4A1A22',
    soon: '#F5C75B',
    soonTint: '#42320D',
    ok: '#86D3A6',
    okTint: '#17392A',
  },
  fonts,
};

/** Ancho a partir del cual la navegación pasa de la parte inferior a la superior. */
export const WIDE = 768;
