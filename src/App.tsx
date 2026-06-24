import { useState } from "react";
import {
  Phone, MessageCircle, ArrowRight, Sparkles, Wrench, Palette,
  Car, Shield, Star, Facebook, ChevronLeft, ChevronRight,
  CheckCircle2, Play, Instagram, Send,
} from "lucide-react";

import heroCar from "@/assets/hero-car.jpg";
import yuriPortrait from "@/assets/yuri-portrait.jpg";
import before1 from "@/assets/before-1.jpg";
import after1 from "@/assets/after-1.jpg";
import before2 from "@/assets/before-2.jpg";
import after2 from "@/assets/after-2.jpg";
import before3 from "@/assets/before-3.jpg";
import after3 from "@/assets/after-3.jpg";
import ctaBg from "@/assets/cta-bg.jpg";

const WHATSAPP = "https://wa.me/+51981883347?text=Hola%20Yuri%2C%20quiero%20cotizar%20mi%20vehículo";

const nav = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Transformaciones", href: "#transformaciones" },
  { label: "Sobre Mí", href: "#sobre-mi" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Contacto", href: "#contacto" },
];

const services = [
  { icon: Palette, title: "Pintura Completa", desc: "Renovación total del acabado del vehículo con pintura de alta gama y secado en cabina." },
  { icon: Wrench, title: "Planchado y Pintura", desc: "Corrección de golpes, abolladuras y restauración visual con acabado original." },
  { icon: Car, title: "Restauración de Autos", desc: "Recuperación integral de vehículos antiguos o deteriorados hasta su mejor versión." },
  { icon: Sparkles, title: "Cambio de Color", desc: "Personalización completa del vehículo con colores a medida y acabados únicos." },
  { icon: Shield, title: "Pulido Profesional", desc: "Recuperación de brillo, eliminación de rayones y protección cerámica." },
  { icon: Star, title: "Reparaciones Estéticas", desc: "Corrección de detalles, retoques puntuales y acabados de precisión." },
];

const transformations = [
  { before: before1, after: after1, title: "Sedán Recuperado", desc: "De carrocería oxidada a un acabado negro espejo." },
  { before: before2, after: after2, title: "Auto Chocado Restaurado", desc: "Planchado completo y pintura rojo deportivo." },
  { before: before3, after: after3, title: "Clásico Restaurado", desc: "Restauración total con pintura blanco perla." },
];

const stats = [
  { value: "500+", label: "Vehículos Restaurados" },
  { value: "480+", label: "Clientes Satisfechos" },
  { value: "12", label: "Años de Experiencia" },
  { value: "700+", label: "Proyectos Completados" },
];

const reasons = [
  "Trabajo detallista en cada milímetro",
  "Atención personalizada de inicio a fin",
  "Acabados profesionales en cabina",
  "Experiencia comprobada en restauración",
  "Transformaciones reales documentadas",
  "Cotización rápida por WhatsApp",
];

const testimonials = [
  { name: "Carlos Méndez", car: "Toyota Corolla 2008", text: "Mi auto parecía perdido después del choque. Yuri lo dejó como nuevo, mejor de lo que esperaba. Trabajo impecable." },
  { name: "María Fernández", car: "Chevrolet Camaro 1972", text: "Restauró un clásico de mi familia que llevaba años parado. Atención al detalle increíble y pasión real por los autos." },
  { name: "Andrés Quispe", car: "Nissan Sentra 2015", text: "Cambio de color completo con un acabado que ningún taller me ofreció. Rápido, honesto y profesional." },
  { name: "Lucía Ramos", car: "Hyundai Tucson 2018", text: "Planchado y pintura en zonas críticas. No se nota nada del daño previo. Recomendado al 100%." },
];

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Services />
      <Transformations />
      <Videos />
      <About />
      <WhyUs />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
    </div>
  );
}

/* ---------- Navbar ---------- */
function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-jet/95 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <a href="#inicio" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-primary font-display text-lg text-primary-foreground">YG</span>
          <span className="hidden font-display text-xl tracking-wider sm:block">YURI GARY</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>

        <a href={WHATSAPP} target="_blank" rel="noopener" className="hidden btn-primary lg:inline-flex">
          <MessageCircle className="h-4 w-4" /> Cotizar
        </a>

        <button onClick={() => setOpen(!open)} className="lg:hidden" aria-label="Menu">
          <div className="flex flex-col gap-1.5">
            <span className={`h-0.5 w-6 bg-foreground transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-6 bg-foreground transition ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-6 bg-foreground transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </div>
        </button>
      </div>
      {open && (
        <div className="border-t border-white/5 bg-jet lg:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-sm font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground">
                {n.label}
              </a>
            ))}
            <a href={WHATSAPP} target="_blank" rel="noopener" className="mt-2 btn-primary">
              <MessageCircle className="h-4 w-4" /> Cotizar por WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-screen items-center overflow-hidden pt-16 md:pt-20">
      <img
        src={heroCar}
        alt="Vehículo siendo pintado"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full animate-slow-zoom object-cover"
      />
      {/* Dark gradient overlay for legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.55) 40%, rgba(0,0,0,0.75) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.6) 100%)" }}
      />

      <div className="container-x relative z-10 py-20">
        <div className="max-w-3xl animate-fade-up">
          <span className="eyebrow">Pintura · Restauración · Transformación</span>
          <h1 className="mt-6 text-balance text-5xl leading-none sm:text-6xl md:text-7xl lg:text-8xl">
            Dale una <span className="text-primary">Nueva Vida</span> a Tu Vehículo
          </h1>
          <p className="mt-6 max-w-2xl text-base text-white/85 sm:text-lg">
            Especialista en pintura automotriz, restauración y recuperación estética de vehículos.
            Transformamos autos antiguos, chocados o desgastados en vehículos que vuelven a destacar.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={WHATSAPP} target="_blank" rel="noopener" className="btn-primary">
              <MessageCircle className="h-4 w-4" /> Cotizar por WhatsApp
            </a>
            <a href="#transformaciones" className="btn-outline">
              Ver Transformaciones <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { t: "Transformaciones Reales", i: Sparkles },
              { t: "Atención Personalizada", i: Shield },
              { t: "Cotización Rápida", i: MessageCircle },
            ].map(({ t, i: Icon }) => (
              <div key={t} className="flex items-center gap-3 rounded-lg border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-sm">
                <Icon className="h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm font-medium text-white">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2">
        <div className="flex h-10 w-6 justify-center rounded-full border border-white/30 p-1">
          <div className="h-2 w-1 animate-bounce rounded-full bg-white/80" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Services ---------- */
function Services() {
  return (
    <section id="servicios" className="section-pad bg-jet">
      <div className="container-x">
        <div className="mb-14 max-w-2xl">
          <span className="eyebrow">Lo que hacemos</span>
          <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl">Servicios Especializados</h2>
          <p className="mt-4 text-muted-foreground">
            Cada servicio se ejecuta con materiales premium y atención al detalle en cabina profesional.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group relative bg-jet p-8 transition-colors hover:bg-graphite">
              <div className="mb-6 grid h-12 w-12 place-items-center rounded-lg bg-primary/10 text-primary transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-2xl">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Transformations (Before/After) ---------- */
function BeforeAfter({ before, after }: { before: string; after: string }) {
  const [pos, setPos] = useState(50);
  return (
    <div
      className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-xl"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        setPos(Math.max(0, Math.min(100, x)));
      }}
      onTouchMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.touches[0].clientX - rect.left) / rect.width) * 100;
        setPos(Math.max(0, Math.min(100, x)));
      }}
    >
      <img src={after} alt="Después" loading="lazy" width={1024} height={768} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img src={before} alt="Antes" loading="lazy" width={1024} height={768} className="absolute inset-0 h-full w-full object-cover" style={{ width: `${100 / (pos / 100)}%`, maxWidth: "none" }} />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-primary shadow-[0_0_20px_rgba(255,0,0,0.6)]" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 left-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground">
          <ChevronLeft className="h-4 w-4" /><ChevronRight className="h-4 w-4 -ml-1" />
        </div>
      </div>
      <span className="absolute left-3 top-3 rounded bg-black/70 px-2 py-1 text-xs font-bold uppercase tracking-wider text-white">Antes</span>
      <span className="absolute right-3 top-3 rounded bg-primary px-2 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">Después</span>
    </div>
  );
}

function Transformations() {
  return (
    <section id="transformaciones" className="section-pad bg-background">
      <div className="container-x">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Resultados reales</span>
            <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl">Antes y Después</h2>
            <p className="mt-4 text-muted-foreground">
              Desliza sobre cada imagen para descubrir la transformación. Cada proyecto es trabajo verificable.
            </p>
          </div>
          <a href={WHATSAPP} target="_blank" rel="noopener" className="btn-outline">
            Quiero el mío así <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {transformations.map((t) => (
            <article key={t.title} className="group">
              <BeforeAfter before={t.before} after={t.after} />
              <h3 className="mt-4 text-xl">{t.title}</h3>
              <p className="text-sm text-muted-foreground">{t.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Videos ---------- */
function Videos() {
  return (
    <section className="section-pad bg-graphite">
      <div className="container-x">
        <div className="mb-14 max-w-2xl">
          <span className="eyebrow">Trabajo en acción</span>
          <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl">Mira Nuestro Trabajo en Acción</h2>
          <p className="mt-4 text-muted-foreground">
            Procesos reales, sin filtros. Así devolvemos la vida a cada vehículo.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[heroCar, after1, after2, after3].map((src, i) => (
            <div key={i} className="group relative aspect-[9/16] overflow-hidden rounded-xl bg-jet">
              <img src={src} alt={`Video ${i + 1}`} loading="lazy" width={400} height={711} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <button className="absolute inset-0 grid place-items-center" aria-label="Reproducir video">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-primary/90 text-primary-foreground transition-transform group-hover:scale-110">
                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                </span>
              </button>
              <div className="absolute bottom-3 left-3 right-3 text-xs font-medium text-white">
                Proyecto #{i + 1} · Restauración completa
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <section id="sobre-mi" className="section-pad bg-background">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <img src={yuriPortrait} alt="Yuri Gary" loading="lazy" width={1024} height={1280} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden rounded-xl border border-white/10 bg-jet p-5 shadow-elevated md:block">
              <div className="font-display text-4xl text-primary">12+</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Años de pasión</div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <span className="eyebrow">Sobre mí</span>
            <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl">Detrás de Cada Transformación</h2>
            <div className="mt-6 space-y-4 text-muted-foreground">
              <p>
                Soy <span className="font-semibold text-foreground">Yuri Gary</span>, especialista en pintura automotriz y restauración de vehículos. Mi pasión es devolverle la vida a autos que muchos consideran perdidos.
              </p>
              <p>
                Durante años he trabajado transformando vehículos antiguos, chocados y desgastados, ayudando a sus propietarios a recuperar el orgullo de conducirlos.
              </p>
              <p>
                Cada proyecto recibe atención personalizada porque entiendo que un vehículo es mucho más que un medio de transporte: es parte de la historia de cada cliente.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/5">
              {stats.map((s) => (
                <div key={s.label} className="bg-jet p-5">
                  <div className="font-display text-3xl text-primary sm:text-4xl">{s.value}</div>
                  <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Why Us ---------- */
function WhyUs() {
  return (
    <section className="section-pad bg-jet">
      <div className="container-x">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow justify-center">Por qué elegirnos</span>
          <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl">Tu Auto Está en Buenas Manos</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <div key={r} className="flex items-start gap-4 rounded-xl border border-white/10 bg-graphite p-6 transition-all hover:-translate-y-1 hover:border-primary/50">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-primary" />
              <span className="font-medium">{r}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
function Testimonials() {
  const [idx, setIdx] = useState(0);
  const visible = 1;
  const next = () => setIdx((i) => (i + 1) % testimonials.length);
  const prev = () => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonios" className="section-pad bg-background">
      <div className="container-x">
        <div className="mb-14 max-w-2xl">
          <span className="eyebrow">Testimonios</span>
          <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl">Lo Que Dicen Nuestros Clientes</h2>
        </div>

        <div className="grid gap-6 md:hidden">
          {testimonials.slice(idx, idx + 1).map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
          <div className="flex items-center justify-between">
            <button onClick={prev} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-white/5"><ChevronLeft className="h-5 w-5" /></button>
            <span className="text-sm text-muted-foreground">{idx + 1} / {testimonials.length}</span>
            <button onClick={next} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-white/5"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} t={t} />
            ))}
          </div>
        </div>
        {/* keep visible variable usage */}
        <span className="hidden">{visible}</span>
      </div>
    </section>
  );
}

function TestimonialCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <article className="rounded-2xl border border-white/10 bg-graphite p-8">
      <div className="mb-4 flex gap-1 text-primary">
        {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
      </div>
      <p className="text-lg text-foreground/90">"{t.text}"</p>
      <div className="mt-6 flex items-center gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary/20 font-display text-lg text-primary">
          {t.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
        </div>
        <div className="min-w-0">
          <div className="truncate font-semibold">{t.name}</div>
          <div className="truncate text-sm text-muted-foreground">{t.car}</div>
        </div>
      </div>
    </article>
  );
}

/* ---------- CTA ---------- */
function CTA() {
  return (
    <section className="relative overflow-hidden">
      <img src={ctaBg} alt="" loading="lazy" width={1920} height={1080} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50" />
      <div className="container-x relative z-10 py-24 md:py-32">
        <div className="max-w-2xl">
          <span className="eyebrow">Cotiza hoy</span>
          <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl">¿Listo Para Transformar Tu Auto?</h2>
          <p className="mt-6 text-lg text-white/85">
            No importa si tu vehículo está viejo, golpeado o parece una chatarra. Podemos devolverle su mejor versión.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={WHATSAPP} target="_blank" rel="noopener" className="btn-primary">
              <MessageCircle className="h-4 w-4" /> Solicitar Cotización
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener" className="btn-outline">
              Enviar Fotos por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */
function Contact() {
  return (
    <section id="contacto" className="section-pad bg-background">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="eyebrow">Contacto</span>
            <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl">Solicita Tu Evaluación</h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Cuéntanos sobre tu vehículo. Respondemos cotizaciones en menos de 24h por WhatsApp.
            </p>

            <div className="mt-10 space-y-4">
              <a href={WHATSAPP} target="_blank" rel="noopener" className="flex items-center gap-4 rounded-xl border border-white/10 bg-graphite p-4 transition-all hover:border-primary">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><MessageCircle className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">WhatsApp</div>
                  <div className="font-semibold">Chatea ahora →</div>
                </div>
              </a>
              <a
  href="https://www.facebook.com/p/Taller-Ayrton-Senna-de-Yuri-Gary-Rúa-Balboa-981883347-100092653726120/"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-4 rounded-xl border border-white/10 bg-graphite p-4 transition-all hover:border-primary"
>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><Facebook className="h-5 w-5" /></span>
                <div><div className="text-xs uppercase tracking-widest text-muted-foreground">Facebook</div><div className="font-semibold">Yuri Gary Automotriz</div></div>
              </a>
              <a
  href="https://www.tiktok.com/@yuripintor1"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-4 rounded-xl border border-white/10 bg-graphite p-4 transition-all hover:border-primary"
>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><Instagram className="h-5 w-5" /></span>
                <div><div className="text-xs uppercase tracking-widest text-muted-foreground">TikTok / Instagram</div><div className="font-semibold">@yurigary</div></div>
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [data, setData] = useState({ nombre: "", telefono: "", modelo: "", anio: "", servicio: "", mensaje: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hola Yuri, soy ${data.nombre}.%0ATeléfono: ${data.telefono}%0AVehículo: ${data.modelo} ${data.anio}%0AServicio: ${data.servicio}%0A%0A${data.mensaje}`;
    window.open(`https://wa.me/+51981883347?text=${text}`, "_blank");
  };
  const input = "w-full rounded-lg border border-white/10 bg-graphite px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";
  return (
    <form onSubmit={submit} className="rounded-2xl border border-white/10 bg-jet p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <input required placeholder="Nombre" value={data.nombre} onChange={(e) => setData({ ...data, nombre: e.target.value })} className={input} />
        <input required type="tel" placeholder="Teléfono" value={data.telefono} onChange={(e) => setData({ ...data, telefono: e.target.value })} className={input} />
        <input required placeholder="Modelo del vehículo" value={data.modelo} onChange={(e) => setData({ ...data, modelo: e.target.value })} className={input} />
        <input required placeholder="Año" value={data.anio} onChange={(e) => setData({ ...data, anio: e.target.value })} className={input} />
        <select required value={data.servicio} onChange={(e) => setData({ ...data, servicio: e.target.value })} className={`${input} sm:col-span-2`}>
          <option value="">Servicio requerido</option>
          {services.map((s) => <option key={s.title} value={s.title}>{s.title}</option>)}
        </select>
        <textarea placeholder="Cuéntanos sobre tu vehículo..." value={data.mensaje} onChange={(e) => setData({ ...data, mensaje: e.target.value })} rows={4} className={`${input} sm:col-span-2 resize-none`} />
      </div>
      <button type="submit" className="mt-6 w-full btn-primary">
        <Send className="h-4 w-4" /> Solicitar Evaluación
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">Al enviar, abriremos WhatsApp con tu solicitud lista.</p>
    </form>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="border-t border-white/5 bg-jet">
      <div className="container-x py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-md bg-primary font-display text-lg text-primary-foreground">YG</span>
              <span className="font-display text-xl tracking-wider">YURI GARY</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Especialistas en pintura automotriz, restauración y transformación de vehículos.
            </p>
          </div>
          <div>
            <div className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">Links</div>
            <ul className="space-y-2 text-sm">
              {nav.map((n) => (
                <li key={n.href}><a href={n.href} className="text-foreground/80 hover:text-primary">{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">Síguenos</div>
            <div className="flex gap-3">
              <a
  href="https://www.facebook.com/p/Taller-Ayrton-Senna-de-Yuri-Gary-Rúa-Balboa-981883347-100092653726120/"
  target="_blank"
  rel="noopener noreferrer"
  className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 hover:border-primary hover:text-primary"
  aria-label="Facebook"
><Facebook className="h-4 w-4" /></a>
              <a
  href="https://www.tiktok.com/@yuripintor1"
  target="_blank"
  rel="noopener noreferrer"
  className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 hover:border-primary hover:text-primary"
  aria-label="TikTok"
><Instagram className="h-4 w-4" /></a>
              <a href={WHATSAPP} target="_blank" rel="noopener" className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 hover:border-primary hover:text-primary" aria-label="WhatsApp"><MessageCircle className="h-4 w-4" /></a>
              <a href="tel:000" className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 hover:border-primary hover:text-primary" aria-label="Tel"><Phone className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} Yuri Gary. Todos los derechos reservados.</span>
          <span>Diseño automotriz premium.</span>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-red transition-transform hover:scale-110"
        aria-label="Cotizar por WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </footer>
  );
}
