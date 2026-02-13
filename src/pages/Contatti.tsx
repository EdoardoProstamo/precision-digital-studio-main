import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { SITE_CONFIG } from "@/lib/siteConfig";

const Contatti = () => {
  return (
    <Layout>
      <title>Contatti | Studio Commercialista Brescia - Studio M.T.</title>
      <meta name="description" content="Contatta lo Studio M.T. Mingardi Claudia Srl a Brescia. Telefono, email e indirizzo per consulenza fiscale e contabile." />

      <section className="section-padding bg-muted pattern-dots">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">Contatti</span>
            <h1 className="text-3xl md:text-5xl font-bold mt-3 mb-4">Come raggiungerci</h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Siamo a vostra disposizione per qualsiasi informazione o per fissare un appuntamento.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal>
              <div className="bg-card rounded-xl border border-border p-8 card-lift h-full">
                <div className="text-3xl mb-4">📍</div>
                <h2 className="font-bold text-xl mb-3">Indirizzo</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {SITE_CONFIG.address}
                </p>
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block gradient-cta text-primary-foreground font-medium px-5 py-2.5 rounded-lg text-sm transition-opacity duration-200 hover:opacity-90"
                >
                  Apri in Google Maps
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="bg-card rounded-xl border border-border p-8 card-lift h-full">
                <div className="text-3xl mb-4">📞</div>
                <h2 className="font-bold text-xl mb-3">Telefono</h2>
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="text-primary text-lg font-semibold hover:underline"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <p className="text-muted-foreground text-sm mt-2">
                  Orari: {SITE_CONFIG.orari}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="bg-card rounded-xl border border-border p-8 card-lift h-full">
                <div className="text-3xl mb-4">✉️</div>
                <h2 className="font-bold text-xl mb-3">Email</h2>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-primary text-lg font-semibold hover:underline break-all"
                >
                  {SITE_CONFIG.email}
                </a>
                <p className="text-muted-foreground text-sm mt-2">
                  Rispondiamo entro 24 ore lavorative.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="bg-card rounded-xl border border-border p-8 card-lift h-full">
                <div className="text-3xl mb-4">🕐</div>
                <h2 className="font-bold text-xl mb-3">Orari di Apertura</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {SITE_CONFIG.orari}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contatti;
