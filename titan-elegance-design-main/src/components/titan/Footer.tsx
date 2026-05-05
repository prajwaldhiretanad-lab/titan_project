export function Footer() {
  return (
    <footer className="relative border-t border-border bg-background py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-3xl text-foreground">Titan</span>
              <span className="hairline text-[0.55rem] text-gold">EST·1984</span>
            </div>
            <p className="mt-5 max-w-sm text-sm text-muted-foreground">
              Crafting time. Defining elegance. A heritage of Indian horology since 1984.
            </p>
          </div>
          {[
            { title: "Explore", links: ["Collections", "New Arrivals", "Bestsellers", "Gift Guide"] },
            { title: "Company", links: ["About", "Heritage", "Boutiques", "Contact"] },
          ].map((c) => (
            <div key={c.title}>
              <div className="hairline mb-5 text-[0.55rem] text-gold">{c.title}</div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="transition-colors hover:text-foreground">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 md:flex-row md:items-center">
          <div className="hairline text-[0.55rem] text-muted-foreground">© 2026 Titan Watches India. All rights reserved.</div>
          <div className="flex gap-6">
            {["Instagram", "YouTube", "LinkedIn", "X"].map((s) => (
              <a key={s} href="#" className="hairline text-[0.55rem] text-muted-foreground transition-colors hover:text-gold">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
