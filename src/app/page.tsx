import Image from "next/image";
import catalogueData from "@/catalogue.json";

interface CatalogueItem {
  title: string;
  demoLink: string;
  imageSrc: string;
  description?: string;
}

export default function Home() {
  const items = catalogueData as CatalogueItem[];

  return (
    <div className="min-h-screen bg-background selection:bg-accent/30">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <span className="font-serif text-2xl tracking-tighter text-gold">The Digital RSVP</span>
          </div>
          <div className="flex items-center gap-8 text-sm font-medium opacity-80">
            <a href="#" className="hover:text-gold transition-colors">How it works</a>
            <a href="#" className="hover:text-gold transition-colors">Pricing</a>
            <button className="rounded-full bg-accent px-6 py-2 text-white hover:opacity-90 transition-opacity">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="font-serif text-5xl md:text-7xl font-light tracking-tight text-foreground mb-6">
            Elegance in Every <span className="text-gold italic">Detail</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-foreground/60 leading-relaxed mb-12">
            Discover a curated collection of digital wedding invitations designed to captivate your guests and perfectly tell your unique story.
          </p>
        </div>
      </section>

      {/* Catalogue Grid */}
      <main className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {items.map((item, index) => (
            <div 
              key={index} 
              className="group relative flex flex-col overflow-hidden rounded-2xl glass transition-all hover:scale-[1.02] hover:shadow-2xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img 
                  src={item.imageSrc} 
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <a 
                    href={item.demoLink}
                    target="_blank"
                    className="w-full rounded-lg bg-white/20 backdrop-blur-md py-3 text-center text-white font-medium hover:bg-white/30 transition-colors"
                  >
                    View Demo
                  </a>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-serif text-2xl text-foreground group-hover:text-gold transition-colors italic">
                    {item.title}
                  </h3>
                  <span className="text-xs font-semibold tracking-widest uppercase text-gold/60">Exclusive</span>
                </div>
                <p className="text-sm text-foreground/50 leading-relaxed min-h-[3rem]">
                  {item.description || "A timeless design crafted for an unforgettable celebration of love."}
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <a 
                    href={`/create/${encodeURIComponent(item.title.toLowerCase().replace(/\s+/g, '-'))}?templateName=${encodeURIComponent(item.title)}`}
                    className="flex-1 rounded-lg border border-accent/20 py-2 text-center text-sm font-medium hover:bg-accent hover:text-white transition-all text-accent group-hover:border-accent"
                  >
                    Select Design
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-background/50 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="font-serif text-xl tracking-tighter text-gold/80">The Digital RSVP</span>
          <p className="text-sm text-foreground/40">
            © 2024 The Digital RSVP. Beautifully crafted invitations for modern couples.
          </p>
          <div className="flex gap-6">
            <a href="#" className="opacity-40 hover:opacity-100 transition-opacity tracking-widest text-[10px] uppercase font-bold">Instagram</a>
            <a href="#" className="opacity-40 hover:opacity-100 transition-opacity tracking-widest text-[10px] uppercase font-bold">Pinterest</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
