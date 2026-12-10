'use client'

import { useEffect, useState } from 'react'
import { getTaxonomy, getTileset } from '@schleegleixner/react-statamic-api'

// Result of the last finished request, tagged with the site it belongs to
type TilesetResult = {
  site_id: string
  collection: any | null
  has_error: boolean
}

export function useTileset(site_id: string = 'default') {
  const [result, setResult] = useState<TilesetResult | null>(null)

  useEffect(() => {
    let is_cancelled = false

    const fetchData = async () => {
      try {
        const tileset = await getTileset(site_id)
        const sdg_taxonomy = await getTaxonomy('sdg_targets', site_id)

        if (is_cancelled) {
          return
        }

        // merge sdg data into tileset (multiple targets per entry possible)
        const merged = tileset.map((entry: any) => {
          const sdg_terms = (entry.content?.tags?.sdg_targets ?? [])
            .map((slug: string) => {
              const term = sdg_taxonomy.find((t: any) => t.slug === slug)
              if (term == null) {
                return null
              }

              const normalized = { ...term, data: { ...term.data } }
              if (normalized.data?.title) {
                const parts = normalized.data.title.split(/\s*[-–—]\s*/) // split by dash variants
                normalized.data.title = parts[1] ?? parts[0] ?? ''
              }

              return normalized
            })
            .filter(Boolean)

          return {
            ...entry,
            content: {
              ...entry.content,
              sdg_targets: sdg_terms,
            },
          }
        })

        setResult({ site_id, collection: merged, has_error: false })
      } catch (err) {
        if (is_cancelled) {
          return
        }
        // eslint-disable-next-line no-console
        console.error(err)
        // keep the previous collection, like before
        setResult(prev => ({
          site_id,
          collection: prev?.collection ?? null,
          has_error: true,
        }))
      }
    }

    fetchData()

    return () => {
      is_cancelled = true
    }
  }, [site_id])

  // loading until a result for the current site has arrived
  const is_current = result?.site_id === site_id

  return {
    collection: result?.collection ?? null,
    is_loading: !is_current,
    has_error: is_current && result.has_error,
  }
}
