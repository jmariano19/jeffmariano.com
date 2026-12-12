import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { ContactForm } from "@/components/ContactPill";
import styles from "./typography.module.css";
import ConsultantMotion from "./ConsultantMotion";

const serif = localFont({ src: "../../fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic", display: "swap", variable: "--workflow-serif" });
const description = "I help engineering and technical service firms cut the back-and-forth behind quotes and client requests, so your team has more time for billable work.";
export const metadata: Metadata = {
  title: "Workflow Partner for engineering and technical service firms",
  description,
  alternates: { canonical: "/consultant", languages: { en: "/consultant", es: "/consultant?lang=es" } },
  openGraph: { title: "Answer customers faster. Give your team time back.", description, url: "https://www.jeffmariano.com/consultant", type: "website" },
};

const copy = {
  en: {
    nav: ["Example", "What you get", "How we’ll know"],
    title: ["Answer customers faster.", "Give your team time back."],
    description, cta: "Request a free 15-minute walkthrough", shortCta: "Request a free walkthrough",
    lead: "Bring one recent request. We’ll look at where it got stuck and whether it’s worth fixing.",
    proof: "15+ years in product design, including in-house work on frontline tools at Verizon.",
    example: ["One request.", "A clearer reply.", "Illustrative example · Engineering quote request"],
    beforeAfter: [
      ["Before", "The customer has to chase.", "A quote request gets forwarded twice. An engineer stops billable work to dig up a detail. The customer calls back before anyone owns the reply."],
      ["After", "One person owns the reply.", "The request, project details, and draft reply are in one place. The person responsible checks scope and price before sending."],
    ],
    offer: ["Know what to fix", "before you pay", "to build."], included: "What’s included",
    plans: [
      ["01 / Start here", "Walkthrough", "Bring one request. We’ll see where it got stuck.", "Free", "15-minute call", "No payment required", ["A 15-minute call", "A brief workflow overview", "Initial discovery questions"], ""],
      ["02 / Find the fix", "Workflow audit", "Get a map of one workflow and the first change to try.", "$750", "USD · one-time", "Keep the audit and make the change yourself", ["Audit of one workflow", "Review of 10–20 recent requests", "Findings you can act on yourself"], "Available after the walkthrough"],
      ["03 / Test the fix", "Four-week pilot", "Put a workflow change into practice over four weeks.", "$4,500", "USD total", "$4,500 total, including the audit. If you’ve paid $750, the balance is $3,750.", ["Workflow audit included", "Four weeks to pilot the change", "Test the change on real work"], "Optional after the audit"],
    ],
    audit: ["What your $750 audit includes", "See what you’d get back.", "A one-page map of one workflow, a baseline from 10–20 recent requests, and one change your team can make without paying for a build.", "Illustration · Not client results", "Sample one-page audit", "Inspection requests · 12 hypothetical examples", "Where it stalls: Requests get forwarded when the site address is missing and no one owns the reply.", "Example baseline", "1 business day to first useful reply · 15 min of staff time per request", "First change to try: Give one coordinator ownership of the first reply and a checklist for missing details."],
    why: ["Why me", "I design for the people", "doing the work.", "See my portfolio", "15+ years in product design, including in-house work on frontline retail and contact-center experiences at Verizon.", "I led a retail point-of-sale AI redesign that employees went on to use daily, by choice."],
    approach: [["Observe", "I watch how real requests move today."], ["Redesign", "We simplify the steps with the people who do them."], ["Implement", "We put the change into everyday work."], ["Test with staff", "We check it on real days and adjust."]],
    human: ["I use AI when it helps.", "A person always owns the decisions about prices, scope, and commitments to customers."],
    measure: ["How we’ll know it worked", "How we", "measure", "the difference."],
    questions: ["Did customers get a useful answer sooner?", "Did staff spend fewer minutes chasing it?", "Four weeks later, does the team still use the new process on a busy day?"],
    measureNote: "We measure response time and staff time before and after. Then we look at what the time saved could make room for, like more billable work or delaying a hire.",
    contact: { availability: "Open to a few pilot projects", headline: ["Let’s find one", "workflow worth", "improving."], intro: "No complicated AI strategy required. Let’s start with one problem worth solving.", form: "Let’s discuss your workflow", formIntro: "Tell me a little about your team and the task that eats the most time. I’ll get back to you personally.", placeholder: "What does your team do every day that feels repetitive?" },
    footer: "Independent practice, not affiliated with or endorsed by any employer.",
  },
  es: {
    nav: ["Ejemplo", "Qué recibes", "Cómo lo medimos"],
    title: ["Responde más rápido.", "Devuélvele tiempo a tu equipo."],
    description: "Ayudo a firmas de ingeniería y servicios técnicos a reducir las idas y vueltas de las cotizaciones y solicitudes, para que su equipo tenga más tiempo para el trabajo facturable.",
    cta: "Solicita una llamada gratis de 15 minutos", shortCta: "Solicita una llamada gratis",
    lead: "Trae una solicitud reciente. Veremos dónde se atascó y si vale la pena resolverlo.",
    proof: "Más de 15 años en diseño de productos, incluidas herramientas de trabajo para equipos de atención al cliente en Verizon.",
    example: ["Una solicitud.", "Una respuesta más clara.", "Ejemplo ilustrativo · Cotización de ingeniería"],
    beforeAfter: [
      ["Antes", "El cliente tiene que insistir.", "La solicitud se reenvía dos veces. Un ingeniero interrumpe su trabajo facturable para buscar un dato. El cliente vuelve a llamar antes de que alguien se haga cargo de responder."],
      ["Después", "Una persona se encarga de responder.", "La solicitud, los datos del proyecto y el borrador están en un solo lugar. La persona responsable revisa el alcance y el precio antes de enviar la respuesta."],
    ],
    offer: ["Descubre qué resolver", "antes de pagar", "por implementarlo."], included: "Qué incluye",
    plans: [
      ["01 / Empieza aquí", "Llamada inicial", "Trae una solicitud. Veremos dónde se atascó.", "Gratis", "15 minutos", "Sin pago", ["Llamada de 15 minutos", "Revisión breve del proceso", "Preguntas iniciales"], ""],
      ["02 / Encuentra la solución", "Auditoría del proceso", "Recibe un mapa de un proceso y el primer cambio que vale la pena probar.", "$750", "USD · pago único", "Puedes aplicar el cambio por tu cuenta", ["Auditoría de un proceso", "Revisión de 10–20 solicitudes recientes", "Recomendaciones que puedes aplicar"], "Disponible después de la llamada"],
      ["03 / Prueba el cambio", "Piloto de cuatro semanas", "Pon en práctica un cambio y pruébalo durante cuatro semanas.", "$4,500", "USD en total", "Incluye la auditoría. Si ya pagaste $750, el saldo es $3,750.", ["Incluye la auditoría", "Cuatro semanas de prueba", "Prueba con trabajo real"], "Opcional después de la auditoría"],
    ],
    audit: ["Qué incluye la auditoría de $750", "Así se ve lo que recibes.", "Un mapa de una página, una medición inicial de 10–20 solicitudes recientes y un cambio que tu equipo puede aplicar sin pagar por una implementación.", "Ejemplo ilustrativo · No son resultados de clientes", "Ejemplo de auditoría", "Solicitudes de inspección · 12 casos hipotéticos", "Dónde se atasca: se reenvían las solicitudes cuando falta la dirección y nadie se encarga de responder.", "Medición inicial de ejemplo", "1 día hábil hasta la primera respuesta útil · 15 min de trabajo por solicitud", "Primer cambio: asignar la primera respuesta a una persona y darle una lista de los datos que debe confirmar."],
    why: ["Sobre mí", "Diseño para las personas", "que hacen el trabajo.", "Ver mi portafolio", "Más de 15 años diseñando productos, incluidas herramientas para equipos de tiendas y centros de atención en Verizon.", "Lideré el rediseño de una herramienta de IA para puntos de venta que el personal decidió usar a diario."],
    approach: [["Observar", "Veo cómo se manejan las solicitudes hoy."], ["Rediseñar", "Simplificamos los pasos con quienes hacen el trabajo."], ["Implementar", "Ponemos el cambio en práctica en el día a día."], ["Probar con el equipo", "Lo probamos en días reales de trabajo y ajustamos."]],
    human: ["Uso IA cuando ayuda.", "Una persona siempre decide sobre precios, alcance y compromisos con clientes."],
    measure: ["Cómo sabremos si funcionó", "Cómo", "medimos", "la diferencia."],
    questions: ["¿Los clientes recibieron una respuesta útil antes?", "¿El equipo dedicó menos tiempo a buscar información?", "Cuatro semanas después, ¿el equipo sigue usando el proceso en un día de mucho trabajo?"],
    measureNote: "Medimos el tiempo de respuesta y el tiempo de trabajo antes y después. Luego vemos qué permite hacer ese tiempo recuperado, como asumir más trabajo facturable o posponer una contratación.",
    contact: { availability: "Disponible para algunos proyectos piloto", headline: ["Busquemos un", "proceso que valga", "la pena mejorar."], intro: "No hace falta una estrategia de IA complicada. Empecemos con un problema que valga la pena resolver.", form: "Hablemos de tu proceso", formIntro: "Cuéntame un poco sobre tu equipo y la tarea que más tiempo les quita. Te responderé personalmente.", placeholder: "¿Qué tarea repetitiva hace tu equipo cada día?" },
    footer: "Práctica independiente, sin afiliación ni respaldo de empleadores.",
  },
} as const;

const width = "mx-auto w-[calc(100%_-_40px)] max-w-[1226px] sm:w-[calc(100%_-_64px)]";
const heading = "text-balance text-[clamp(2rem,4vw,3.625rem)] leading-[1.05] font-semibold tracking-[-0.055em]";
const accent = "font-[family-name:var(--workflow-serif)] font-normal italic text-[#0068dd]";
const label = "text-xs font-semibold tracking-[0.1em] uppercase";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0068dd]";
const asset = "/images/consultant/";
const email = "jmariano19@gmail.com";

function CTA({ children, avatar = false, from }: { children: string; avatar?: boolean; from: string }) {
  return (
    <a href="#contact" data-ga-event="consulting_cta" data-ga-category="consulting" data-ga-label={from}
      className={"inline-flex min-h-[46px] max-w-full items-center justify-center gap-2.5 rounded-full py-1.5 pr-4 text-center text-sm font-medium text-white hover:opacity-85 " + (avatar ? "pl-1.5 " : "pl-4 ") + "bg-[#111] " + focus}>
      {avatar && <Image src={asset + "avatar.png"} width={40} height={40} alt="" className="size-10 shrink-0 rounded-full" priority={from === "Hero"} />}
      <span>{children}</span>
      <Image src={asset + (avatar ? "cta-arrow.svg" : "plan-arrow.svg")} alt="" width={avatar ? 20 : 22} height={avatar ? 20 : 22} className="shrink-0" />
    </a>
  );
}

export default async function Consultant({searchParams}: {searchParams: Promise<{lang?: string | string[]}>}) {
  const lang = (await searchParams).lang === "es" ? "es" : "en";
  const t = copy[lang];
  return (
    <ConsultantMotion lang={lang} className={serif.variable + " min-h-screen bg-[#f6f5f1] font-[family-name:var(--font-inter)] text-[#111]"}>
      <header className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-10 sm:py-10">
        <Link href="/" className={"text-xl font-bold " + focus}>Jeff Mariano</Link>
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <nav aria-label={lang === "es" ? "Secciones" : "Page sections"} className="order-1 flex w-full flex-wrap gap-x-4 gap-y-2 text-xs sm:order-none sm:w-auto sm:text-sm">
            {["example", "offer", "results"].map((id, i) => <a key={id} href={"#" + id} className={focus + " hover:underline"}>{t.nav[i]}</a>)}
          </nav>
          <div className="ml-auto flex rounded-full border border-[#dad7cf] bg-white p-1" aria-label={lang === "es" ? "Idioma" : "Language"}>
            {(["en", "es"] as const).map(l => <Link key={l} href={l === "en" ? "/consultant" : "/consultant?lang=es"} hrefLang={l} aria-current={l === lang ? "page" : undefined} aria-label={l === "en" ? "English" : "Español"} className={"rounded-full px-3 py-2 text-xs font-semibold " + (l === lang ? "bg-[#111] text-white " : "") + focus}>{l.toUpperCase()}</Link>)}
          </div>
        </div>
      </header>
      <main>
        <section className={width + " pt-12 text-center sm:pt-20 lg:pt-24"}>
          <h1 className="text-balance text-[clamp(2.5rem,6vw,5.25rem)] leading-[0.97] font-semibold tracking-[-0.065em]">
            <span className={styles.heroPrimary + " block"}>{t.title[0]}</span><span className={accent + " " + styles.heroAccent + " mt-1 block text-[1.07em] tracking-[-0.04em]"}>{t.title[1]}</span>
          </h1>
          <p className={styles.heroCopy + " mx-auto mt-5 max-w-[830px] text-pretty text-base leading-[1.55] text-[#55534d] sm:text-[22px]"}>{t.description}</p>
          <div className="mt-9 sm:mt-11"><CTA avatar from="Hero">{t.cta}</CTA></div>
          <p className="mx-auto mt-4 max-w-[390px] text-sm leading-6 text-[#55534d]">{t.lead}</p>
          <p className="mx-auto mt-10 max-w-[620px] text-sm text-[#3f4f5c]">{t.proof}</p>
        </section>

        <section id="example" className={width + " mt-16 scroll-mt-8 sm:mt-24"}>
          <h2 data-type-reveal className={heading + " " + styles.reveal + " text-center"}>{t.example[0]} <em className={accent}>{t.example[1]}</em></h2>
          <p className={label + " mt-5 text-center text-[#06589e]"}>{t.example[2]}</p>
          {/* The video storyboard is not footage. This text example is the fallback until the final video is available. */}
          <div className="mt-4 grid gap-4 md:grid-cols-2 md:gap-6">
            {t.beforeAfter.map(([stage, title, body], i) => <article key={stage} className={"rounded-3xl p-6 sm:p-7 " + (i ? "bg-[#e7f1fd]" : "bg-white")}>
              <p className={label + " text-[#06589e]"}>{stage}</p><h3 className="mt-2 text-2xl font-bold tracking-tight">{title}</h3>
              <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-[#3d4145] sm:text-lg">{body}</p>
            </article>)}
          </div>
        </section>

        <section id="offer" className={width + " mt-20 scroll-mt-8 sm:mt-28"}>
          <h2 data-type-reveal className={heading + " " + styles.reveal + " text-center"}>{t.offer[0]} <em className={accent}>{t.offer[1]}</em> {t.offer[2]}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3 sm:mt-11">
            {t.plans.map(([stage, name, details, price, terms, payment, included, next], i) => (
              <article key={stage} className={"flex flex-col rounded-[20px] border p-5 lg:p-[26px] " + (i === 2 ? "border-transparent bg-linear-to-b from-white to-[#dbebfb]" : "border-[#d4d4d4] bg-white")}>
                <p className={label + " text-[#4a4a4a]"}>{stage}</p><h3 className="mt-2 text-2xl font-semibold tracking-tight">{name}</h3>
                <p className="mt-2 min-h-12 text-base leading-relaxed text-[#555]">{details}</p>
                <div className="mt-4 flex flex-wrap items-baseline gap-x-2"><strong className="text-[44px] leading-[1.1] tracking-[-0.07em]">{price}</strong><span className="text-sm text-[#555]">{terms}</span></div>
                <p className={"mt-3 flex min-h-16 items-center rounded-xl px-3 py-2 text-sm leading-snug " + (i === 2 ? "bg-[#dfedfc]" : "bg-[#f2f2f2]")}>{payment}</p>
                <p className={label + " mt-6 text-[#555]"}>{t.included}</p>
                <ul className="mt-2 mb-5">{included.map(item => <li key={item} className="border-t border-black/15 py-2.5 text-sm leading-normal">{item}</li>)}</ul>
                <div className="mt-auto min-h-[46px] text-center">{i === 0 ? <CTA from="Offer">{t.shortCta}</CTA> : <p className="py-3 text-sm font-semibold text-[#3d4145]">{next}</p>}</div>
              </article>
            ))}
          </div>
          <div className="mt-10 grid items-center gap-8 rounded-3xl bg-[#e7f1fd] p-5 sm:p-7 md:grid-cols-[6fr_5fr]">
            <div><p className={label + " text-[#06589e]"}>{t.audit[0]}</p><h3 className="mt-2 text-[clamp(1.65rem,3vw,2.125rem)] leading-tight font-bold tracking-tight">{t.audit[1]}</h3><p className="mt-3 max-w-xl text-base leading-relaxed text-[#3d4145] sm:text-lg">{t.audit[2]}</p></div>
            <article className="space-y-3 rounded-[18px] border border-[#cfdbe7] bg-white p-5 text-sm leading-relaxed text-[#253240] sm:p-6">
              <p className="text-[11px] font-semibold tracking-wide text-[#06589e] uppercase">{t.audit[3]}</p><h3 className="text-2xl font-medium tracking-tight">{t.audit[4]}</h3>
              <p className="text-[#425464]">{t.audit[5]}</p><p>{t.audit[6]}</p>
              <div className="rounded-[10px] bg-[#edf5fb] px-3 py-2"><p className="text-xs font-semibold text-[#06589e] uppercase">{t.audit[7]}</p><p>{t.audit[8]}</p></div><p>{t.audit[9]}</p>
            </article>
          </div>
        </section>

        <section id="why-me" className={width + " mt-10 rounded-[30px] bg-white p-6 md:rounded-[50px] md:p-10"}>
          <div className="grid gap-6 md:grid-cols-2 lg:gap-16">
            <div><p className={label + " text-[#555]"}>{t.why[0]}</p><h2 data-type-reveal className={heading + " " + styles.reveal + " mt-3"}>{t.why[1]} <em className={accent}>{t.why[2]}</em></h2>
            <Link href="/" className={"mt-4 inline-block text-sm font-semibold underline underline-offset-4 " + focus}>{t.why[3]} ↗</Link></div>
            <div className="divide-y divide-[#dad7cf] border-y border-[#dad7cf] text-lg leading-snug tracking-tight sm:text-2xl"><p className="py-4">{t.why[4]}</p><p className="py-4">{t.why[5]}</p></div>
          </div>
          <div className="mt-9 grid grid-cols-2 gap-4 md:grid-cols-4">{t.approach.map(([name, details]) => <div key={name} className="border-t-2 border-[#111] pt-3"><h3 className="font-semibold">{name}</h3><p className="mt-1 text-sm leading-relaxed text-[#555]">{details}</p></div>)}</div>
          <p className="mt-7 rounded-2xl bg-[#f2f2f2] p-4 text-sm leading-relaxed sm:p-6">{t.human[0]} <strong>{t.human[1]}</strong></p>
        </section>

        <section id="results" className={width + " my-16 scroll-mt-8 sm:my-24"}>
          <p className={label + " text-[#555]"}>{t.measure[0]}</p><h2 data-type-reveal className={heading + " " + styles.reveal + " mt-3"}>{t.measure[1]} <em className={accent}>{t.measure[2]}</em> {t.measure[3]}</h2>
          <ol className="mt-7 grid gap-4 md:grid-cols-3">{t.questions.map((q, i) => <li key={q} className="rounded-[20px] bg-white p-6"><span className="text-3xl font-semibold text-[#06589e]" aria-hidden>{i + 1}</span><p className="mt-3 text-xl leading-snug tracking-tight">{q}</p></li>)}</ol>
          <p className="mt-5 max-w-[65ch] text-sm leading-relaxed text-[#55534d] sm:text-base">{t.measureNote}</p>
        </section>

        <section id="contact" className="mx-auto mb-7 w-[calc(100%_-_40px)] max-w-[1304px] scroll-mt-5 sm:w-[calc(100%_-_64px)]">
          <div className="grid items-center gap-8 rounded-[28px] bg-[#171717] p-5 text-white sm:p-8 lg:min-h-[670px] lg:grid-cols-[minmax(0,1fr)_minmax(0,389px)] lg:gap-14 lg:rounded-[46px] lg:p-[46px] lg:pl-[80px]">
            <div className="px-2 py-5 sm:px-0 lg:py-8">
              <p className="flex items-center gap-2.5 text-[17px] text-[#a3a3a3] lg:text-[19px]">
                <span className="relative size-3 shrink-0"><Image src={asset + "availability-sparkle.svg"} alt="" width={32} height={32} className="absolute top-1/2 left-1/2 size-8 max-w-none -translate-x-1/2 -translate-y-1/2" /></span>
                {t.contact.availability}
              </p>
              <h2 data-type-reveal className={"mt-4 max-w-[15ch] text-[clamp(2.55rem,6vw,5.5rem)] leading-[0.98] font-bold tracking-[-0.055em]"}>
                {t.contact.headline.map((line, i) => <span key={line} className={styles.contactLine + " block"} data-step={i}>{line}{i < 2 ? " " : ""}</span>)}
              </h2>
              <p className="mt-6 max-w-[52ch] text-base leading-[1.4] text-[#aaa] sm:text-xl">{t.contact.intro}</p>
              <div className="mt-8 flex max-w-[593px] flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#383838] pt-5 text-sm text-[#a3a3a3]">
                <a className={"hover:text-white " + focus} href={"mailto:" + email}>{email}</a>
                <a className={"inline-flex items-center gap-1 underline underline-offset-4 hover:text-white " + focus} href="https://www.linkedin.com/in/jeffrey-mariano-0b28722a/" target="_blank" rel="noopener noreferrer">LinkedIn<Image src={asset + "external-arrow.svg"} alt="" width={10} height={10} /></a>
              </div>
            </div>
            <div id="walkthrough-form" className="scroll-mt-5 rounded-[22px] bg-[#222] p-5 sm:rounded-[28px] sm:p-7 lg:min-h-[535px] lg:py-10">
              <h3 className="max-w-[16ch] px-1 text-[27px] leading-tight font-bold tracking-[-0.035em]">{t.contact.form}</h3>
              <p className="mt-2 mb-6 px-1 text-[15px] leading-[1.5] text-[#aaa]">{t.contact.formIntro}</p>
              <ContactForm source="consulting" tone="dark" locale={lang} placeholder={t.contact.placeholder} />
            </div>
          </div>
        </section>
      </main>
      <footer className="text-[#55534d]">
        <div className={width + " flex flex-wrap justify-between gap-3 border-t border-[#dad7cf] py-6 text-xs"}>
          <p>© {new Date().getFullYear()} Jeff Mariano · {t.footer}</p>
          <Link href="/" className={"underline underline-offset-4 " + focus}>{t.why[3]}</Link>
        </div>
      </footer>
    </ConsultantMotion>
  );
}
