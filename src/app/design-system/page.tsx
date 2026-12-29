import { Button } from "@/components/ui/Button";

import { ThemeSelector } from "@/components/ui/ThemeSelector";

export default function DesignSystemPage() {
  return (
    <main className="mx-auto max-w-2xl space-y-8 px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Nexa design system</h1>
      <ThemeSelector />
      <section className="space-y-4 rounded-xl border border-border bg-surface p-6">
        <h2 className="text-xl font-semibold">Buttons</h2>
        <div className="flex flex-wrap gap-4">
          <Button>Default</Button>
          <Button disabled>Disabled</Button>
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Brand colors</h2>
        <p className="text-primary">Indigo · Primary actions</p>
        <p className="text-accent">Violet · AI features</p>
      </section>
    </main>
  );
}
