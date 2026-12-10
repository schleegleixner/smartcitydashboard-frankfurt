'use client'

import { useMemo, useState } from 'react'
import SourceToggle from '@/components/Inputs/SourceToggle'
import {
  getCompiledDatasource,
  TileDatasourceType,
  TilePayloadType,
} from '@schleegleixner/react-statamic-api'
import { getVariantType } from '@/utils/payload'
import RequestIndicator from '@/components/Elements/RequestIndicator'
import { TileVariantTypes } from '@/utils/variants/TileVariants'
import useIsClient from '@/hooks/useIsClient'

type SourceSelectorProps = {
  tile_payload: TilePayloadType
  children: (
    _payload: TilePayloadType,
    _datasource: TileDatasourceType,
    _variant: TileVariantTypes,
  ) => React.ReactNode
}

export default function SourceSelector({
  tile_payload,
  children,
}: SourceSelectorProps) {
  const [datasource_id, setDatasourceId] = useState<number>(0)
  // the content was always rendered client-side only, keep it that way
  const is_client = useIsClient()

  const datasource = useMemo<TileDatasourceType | null>(
    () =>
      tile_payload ? getCompiledDatasource(tile_payload, datasource_id) : null,
    [datasource_id, tile_payload],
  )

  if (
    !is_client ||
    !datasource ||
    !tile_payload.datasources ||
    tile_payload.datasources.length === 0
  ) {
    return <RequestIndicator />
  }

  const variant = getVariantType(tile_payload)

  return (
    <>
      <SourceToggle
        datasources={tile_payload.datasources}
        onChange={setDatasourceId}
        variant={variant}
      />
      {children(tile_payload, datasource, variant)}
    </>
  )
}
