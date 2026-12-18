import { useMemo, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

type AssetType = 'image' | 'video' | 'text'
type Asset = { id: string; title: string; type: AssetType; platform: string; createdAt: string; aiDisclosure: boolean }

// Mock data until the asset library API exists (Maki: "[Assets] Asset library page").
const MOCK_ASSETS: Asset[] = [
  { id: 'a1', title: 'Winter sale hero', type: 'image', platform: 'Instagram feed', createdAt: '2026-12-16', aiDisclosure: true },
  { id: 'a2', title: 'Product teaser 9:16', type: 'video', platform: 'TikTok', createdAt: '2026-12-15', aiDisclosure: true },
  { id: 'a3', title: 'Launch announcement copy', type: 'text', platform: 'LinkedIn', createdAt: '2026-12-14', aiDisclosure: false },
  { id: 'a4', title: 'Testimonial quote card', type: 'image', platform: 'X', createdAt: '2026-12-12', aiDisclosure: false },
]

export default function Assets() {
  const [filter, setFilter] = useState<'all' | AssetType>('all')
  const [query, setQuery] = useState('')
  const visible = useMemo(
    () =>
      MOCK_ASSETS.filter(
        (asset) =>
          (filter === 'all' || asset.type === filter) &&
          asset.title.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [filter, query],
  )

  return (
    <section className="grid gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Assets</h1>
        <p className="text-sm text-muted-foreground">
          Everything you have generated, in one place. Sample data shown until the library is connected.
        </p>
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <div className="grid gap-2">
          <Label htmlFor="asset-search">Search</Label>
          <Input
            id="asset-search"
            className="w-64"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search assets"
          />
        </div>
        <ToggleGroup
          aria-label="Filter by type"
          value={[filter]}
          onValueChange={(value) => setFilter((value[0] as 'all' | AssetType | undefined) ?? 'all')}
        >
          {(['all', 'image', 'video', 'text'] as const).map((type) => (
            <ToggleGroupItem key={type} value={type} className="min-h-11 capitalize">
              {type}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      {visible.length === 0 ? (
        <p role="status" className="text-sm text-muted-foreground">No assets match.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((asset) => (
            <li key={asset.id}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>{asset.title}</CardTitle>
                  <CardDescription>
                    {asset.platform} · {asset.createdAt}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="capitalize">{asset.type}</Badge>
                  {asset.aiDisclosure && <Badge variant="outline">AI label needed</Badge>}
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
