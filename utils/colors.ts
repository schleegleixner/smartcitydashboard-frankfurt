import tailwindConfig from '@/tailwind.config.js'

type ColorShades = Record<string, string>

// Tailwind 4 dropped resolveConfig, so we read the custom palette straight from the config
const colors = (tailwindConfig.theme?.extend?.colors ?? {}) as Record<
  string,
  ColorShades
>

export function getThemeColor(
  variant: string = 'primary',
  shade: string = 'DEFAULT',
): string {
  return colors[variant]?.[shade] || colors.primary.DEFAULT
}
