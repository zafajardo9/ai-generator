import { useState, type FormEvent } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type Competitor = { id: string; name: string; url: string; notes: string }

// Local state only. Persistence arrives with Maki "[Compete] Competitor workspace v0".
export default function Competitors() {
  const [items, setItems] = useState<Competitor[]>([])

  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name')).trim()
    if (!name) return
    setItems((current) => [
      { id: crypto.randomUUID(), name, url: String(data.get('url')).trim(), notes: String(data.get('notes')).trim() },
      ...current,
    ])
    form.reset()
  }

  return (
    <section className="grid gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">Competitors</h1>
        <Badge variant="secondary">Preview</Badge>
      </div>
      <p className="-mt-4 text-sm text-muted-foreground">
        Track competitors and keep notes. Notes are kept in this browser session only for now. AI analysis of
        pasted ads and posts comes next.
      </p>

      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>Add a competitor</CardTitle>
          <CardDescription>Name is required.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={add}>
            <div className="grid gap-2">
              <Label htmlFor="competitor-name">Name</Label>
              <Input id="competitor-name" name="name" maxLength={120} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="competitor-url">Website</Label>
              <Input id="competitor-url" name="url" type="url" placeholder="https://" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="competitor-notes">Notes</Label>
              <Textarea id="competitor-notes" name="notes" rows={3} maxLength={2000} />
            </div>
            <Button type="submit" className="justify-self-start">Add competitor</Button>
          </form>
        </CardContent>
      </Card>

      {items.length === 0 ? (
        <p role="status" className="text-sm text-muted-foreground">No competitors yet.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.id}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>{item.name}</CardTitle>
                  {item.url && <CardDescription className="break-all">{item.url}</CardDescription>}
                </CardHeader>
                {item.notes && <CardContent className="whitespace-pre-wrap text-sm">{item.notes}</CardContent>}
              </Card>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
