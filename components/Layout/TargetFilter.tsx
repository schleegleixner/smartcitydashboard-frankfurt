'use client'

import SdgLink, { SdgLinkProps } from '@/components/Layout/Navbar/SdgLink'
import React, { useMemo } from 'react'
import { PageMappingType } from '@schleegleixner/react-statamic-api'

export default function TargetFilter({
  sitemap,
  current_page_data,
  onChange,
}: {
  sitemap: PageMappingType[]
  current_page_data: PageMappingType
  onChange: (page_slug: string | null) => void
}) {
  // filter the sitemap, only allow pages that have the content.sdg_target set
  const target_pages = useMemo(
    () => sitemap.filter(page => page.content.sdg_target),
    [sitemap],
  )

  const page_links: SdgLinkProps[] = target_pages.map((page, index) => {
    const active = page.slug === current_page_data.slug

    return {
      index: index,
      slug: page.slug,
      link: active ? `${page.parent.full_url}` : `${page.full_url}`,
      title: page.title,
      active: active,
      target: page.content.filter.sdg_target,
    }
  })

  return (
    <div className="flex flex-wrap items-center justify-start gap-4">
      {page_links.map(l => (
        <SdgLink
          key={l.slug}
          {...l}
          onClick={() => onChange(l.active ? null : l.slug)}
        />
      ))}
    </div>
  )
}
