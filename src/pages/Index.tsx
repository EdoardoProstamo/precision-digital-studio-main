import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import StarRating from "@/components/StarRating";
import FAQSection from "@/components/FAQSection";
import { SITE_CONFIG, SERVICES } from "@/lib/siteConfig";

import heroImage from "@/assets/hero-office.jpg";
import studioImage from "@/assets/studio-exterior.jpg";
import ctaImage from "@/assets/cta-partnership.jpg";
import serviceFiscal from "@/assets/service-fiscal.jpg";
import serviceContabilita from "@/assets/service-contabilita.jpg";
import serviceBilanci from "@/assets/service-bilanci.jpg";
import serviceDichiarazioni from "@/assets/service-dichiarazioni.jpg";
import serviceConsulenza from "@/assets/service-consulenza.jpg";

const SERVICE_IMAGES: Record<string, string> = {
  fiscal: serviceFiscal,
  contabilita: serviceContabilita,
  bilanci: serviceBilanci,
  dichiarazioni: serviceDichiarazioni,
  consulenza: serviceConsulenza,
};

const STRENGTHS = [
  { icon: "📋", title: "Precisione", desc: "Ogni dettaglio curato con attenzione meticolosa" },
  { icon: "🤝", title: "Affidabilità", desc: "Un partner su cui contare in ogni momento" },
  { icon: "📈", title: "Esperienza", desc: "Decenni di competenza al servizio dei clienti" },
  { icon: "⚡", title: "Tempestività", desc: "Risposte rapide e rispetto di ogni scadenza" },
];

const Index = () => {
  return (
    <Layout>
      {/* SEO */}
      <title>Studio Commercialista Brescia | Studio M.T. Mingardi Claudia Srl</title>
      <meta name="description" content="Studio commercialista a Brescia: consulenza fiscale, contabilità, bilanci e dichiarazioni fiscali. Studio M.T. Mingardi Claudia Srl, professionisti al vostro servizio." />

      {/* HERO */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Studio professionale di consulenza fiscale a Brescia" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>

        <div className="relative z-10 section-padding w-full">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl">
              <div
                className="bg-card/95 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-2xl"
                style={{ animation: "reveal-up 0.6s ease-out forwards" }}
              >
                <span className="inline-block text-primary text-sm font-semibold tracking-widest uppercase mb-4">
                  {SITE_CONFIG.category}
                </span>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                  Competenza e affidabilità per il vostro successo
                </h1>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  Da anni al fianco di imprese e professionisti a Brescia, con servizi di consulenza fiscale, contabilità e assistenza aziendale personalizzata.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/servizi"
                    className="gradient-cta text-primary-foreground font-medium px-6 py-3 rounded-lg text-center transition-opacity duration-200 hover:opacity-90"
                  >
                    Scopri i Servizi
                  </Link>
                  <Link
                    to="/contatti"
                    className="border border-border text-foreground font-medium px-6 py-3 rounded-lg text-center transition-colors duration-200 hover:bg-muted"
                  >
                    Contattaci
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVIZI PREVIEW */}
      <section className="section-padding pattern-lines">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">I nostri servizi</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
              Soluzioni professionali su misura
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Offriamo un'ampia gamma di servizi di consulenza fiscale e contabile per accompagnare la crescita della vostra attività.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => (
              <ScrollReveal key={service.id} delay={i * 100}>
                <Link
                  to="/servizi"
                  className="group block bg-card rounded-xl border border-border overflow-hidden card-lift"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={SERVICE_IMAGES[service.imageKey]}
                      alt={service.title + " - Studio commercialista Brescia"}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-lg mb-2">{service.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                      {service.description}
                    </p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="text-center mt-10">
            <Link
              to="/servizi"
              className="inline-block gradient-cta text-primary-foreground font-medium px-8 py-3 rounded-lg transition-opacity duration-200 hover:opacity-90"
            >
              Tutti i Servizi
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* PUNTI DI FORZA */}
      <section className="section-padding bg-muted">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Perché sceglierci</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              I valori che ci guidano ogni giorno nel lavoro con i nostri clienti.
            </p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STRENGTHS.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 100}>
                <div className="bg-card rounded-xl p-6 border border-border text-center card-lift">
                  <span className="text-3xl mb-4 block">{s.icon}</span>
                  <h3 className="font-bold text-lg mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* RECENSIONI */}
      <section className="section-padding">
        <div className="max-w-2xl mx-auto text-center">
          <ScrollReveal>
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">Feedback</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-6">Valutazioni dei clienti</h2>

            <p className="text-muted-foreground text-lg mb-6">
              La soddisfazione dei nostri clienti è la nostra migliore referenza.
            </p>

            <div className="flex justify-center mb-4">
              <StarRating rating={4.8} />
            </div>

            <p className="text-foreground font-semibold text-xl mb-2">
              Valutazione media: 4.8 su 5
            </p>

            <p className="text-muted-foreground text-sm mb-8">
              Basata sulle recensioni dei nostri clienti su Google.
            </p>

            <a
              href={SITE_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block gradient-cta text-primary-foreground font-medium px-8 py-3 rounded-lg transition-opacity duration-200 hover:opacity-90"
            >
              Leggi le Recensioni su Google
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />

      {/* CTA CONTATTI */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={ctaImage} alt="Collaborazione professionale" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/70" />
        </div>
        <div className="relative z-10 section-padding text-center">
          <ScrollReveal>
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                Iniziamo a collaborare
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-8">
                Contattate il nostro studio per una consulenza personalizzata. Siamo a vostra disposizione.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="bg-card text-foreground font-medium px-8 py-3 rounded-lg transition-all duration-200 hover:bg-card/90"
                >
                  Chiama {SITE_CONFIG.phoneDisplay}
                </a>
                <Link
                  to="/contatti"
                  className="border border-primary-foreground/30 text-primary-foreground font-medium px-8 py-3 rounded-lg transition-colors duration-200 hover:bg-primary-foreground/10"
                >
                  Tutti i Contatti
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* STUDIO IMAGE */}
      <section className="section-padding">
        <ScrollReveal>
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/2">
              <img
                src={studioImage}
                alt="Studio M.T. Mingardi Claudia Srl a Brescia"
                className="rounded-xl shadow-lg w-full"
                loading="lazy"
              />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Il nostro studio</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Situato nel cuore di Brescia, lo Studio M.T. Mingardi Claudia Srl offre un ambiente professionale e accogliente dove competenza e attenzione al cliente si incontrano.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Il nostro team di professionisti è sempre aggiornato sulle ultime novità normative per offrire un servizio puntuale e di alta qualità.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </Layout>
  );
};

export default Index;
