import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Boxes, Sparkles, Truck, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "StockFlow — Nunca te quedes sin lo que más vendés" },
      {
        name: "description",
        content:
          "Software de reposición inteligente para almacenes, kioscos y supermercados. Calculá cuándo se agota cada producto y generá el pedido a tus proveedores en un clic.",
      },
      { property: "og:title", content: "StockFlow — Nunca te quedes sin lo que más vendés" },
      {
        property: "og:description",
        content: "Software de reposición inteligente para almacenes, kioscos y supermercados. Calculá cuándo se agota cada producto y generá el pedido a tus proveedores en un clic.",
      },
    ],
  }),
  component: Landing,
});

const features = [
  {
    icon: Sparkles,
    title: "Motor de reposición",
    text: "Analiza stock, mínimos y velocidad de venta para decirte cuántos días te quedan y cuánto comprar.",
  },
  {
    icon: Truck,
    title: "Pedido inteligente",
    text: "Agrupa automáticamente los productos por proveedor. Editás cantidades y enviás por WhatsApp o PDF.",
  },
  {
    icon: TrendingUp,
    title: "Recomendaciones",
    text: "Detecta productos que rotan lento, patrones por día de la semana y mínimos mal configurados.",
  },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Boxes className="size-4" />
          </span>
          <span className="font-display text-lg font-semibold">StockFlow</span>
        </div>
        <Button asChild variant="ghost" size="sm">
          <Link to="/auth">Ingresar</Link>
        </Button>
      </header>

      <section className="hero-glow">
        <div className="mx-auto max-w-3xl px-6 pb-24 pt-20 text-center">
          <p className="fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
            <Sparkles className="size-3 text-primary" />
            Reposición automática para tu comercio
          </p>
          <h1 className="fade-up font-display text-4xl font-semibold leading-tight md:text-6xl">
            Nunca vuelvas a quedarte sin los productos que <span className="text-gradient">más vendés</span>
          </h1>
          <p className="fade-up mx-auto mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
            StockFlow calcula cuándo se agota cada producto, cuánto conviene comprar y arma el pedido
            a cada proveedor por vos.
          </p>
          <div className="fade-up mt-9 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link to="/auth">
                Empezar gratis <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/auth" search={{ mode: "login" }}>
                Ya tengo cuenta
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-6 pb-24 md:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title} className="surface-panel p-6">
            <Icon className="size-5 text-primary" />
            <h2 className="mt-4 font-display text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </div>
        ))}
      </section>

      <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted-foreground">
        StockFlow — control de stock y reposición para comercios.
      </footer>
    </div>
  );
}
