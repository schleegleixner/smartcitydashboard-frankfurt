import { ComponentType, createElement, SVGProps } from 'react'
import * as Icons from '@/components/Icons/ActionFields'
import { TileVariantTypes } from '@/utils/variants/TileVariants'
import IconPlaceholder from '@/components/Icons/Placeholder'

export const ActionFieldsColorMap: Record<string, TileVariantTypes> = {
  bildung: 'red',
  'globale-verantwortung-eine-welt-und-nachhaltige-beschaffung': 'green',
  'klima-umwelt-und-ressourcen': 'blue',
  'nachhaltige-mobilitaet': 'purple',
  'nachhaltige-stadtentwicklung': 'orange',
  'soziale-gerechtigkeit-und-gesundheitliche-chancengleichheit': 'glacial',
  'wirtschaft-und-finanzen': 'brown',
} as const

export const ActionFieldsIconMap = {
  bildung: IconPlaceholder,
  'globale-verantwortung-eine-welt-und-nachhaltige-beschaffung':
    Icons.GlobaleVerantwortung,
  'klima-umwelt-und-ressourcen': Icons.KlimaResourcenUmwelt,
  'nachhaltige-mobilitaet': Icons.NachhaltigeMobilitaet,
  'nachhaltige-stadtentwicklung': Icons.NachhaltigeStadtentwicklung,
  'soziale-gerechtigkeit-und-gesundheitliche-chancengleichheit':
    Icons.SozialeUndGesundheitlicheGerechtigkeit,
  'wirtschaft-und-finanzen': Icons.ArbeitUndWirtschaft,
}

// Renders nothing; fallback for unknown action fields
function EmptyIcon(_props: SVGProps<SVGSVGElement>) {
  return null
}

// Icon component of an action field, never undefined
export const getActionFieldIcon = (action_field?: string | null) =>
  ActionFieldsIconMap[action_field as keyof typeof ActionFieldsIconMap] ||
  EmptyIcon

// Renders the given icon or the icon of the action field
export function ActionFieldIcon({
  action_field,
  icon,
  ...props
}: SVGProps<SVGSVGElement> & {
  action_field?: string | null
  icon?: ComponentType<SVGProps<SVGSVGElement>>
}) {
  return createElement(icon ?? getActionFieldIcon(action_field), props)
}
