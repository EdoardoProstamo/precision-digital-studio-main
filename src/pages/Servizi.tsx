import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { SERVICES, SITE_CONFIG } from "@/lib/siteConfig";

import serviceFiscal from "@/assets/service-fiscal.jpg";
import serviceContabilita from "@/assets/service-contabilita.jpg";
import serviceBilanci from "@/assets/service-bilanci.jpg";
import serviceDichiarazioni from "@/assets/service-dichiarazioni.jpg";
import serviceConsulenza from "@/assets/service-consulenza.jpg";
import infoImage from "@/assets/info-bookshelf.jpg";

const SERVICE_IMAGES: Record<string, string> = {
  fiscal: serviceFiscal,
  contabilita: serviceContabilita,
  bilanci: serviceBilanci,
  dichiarazioni: serviceDichiarazioni,
  consulenza: serviceConsulenza,
};

const Servizi = () => {
  return (
    <Layout>
      <title>Servizi | Studio Commercialista Brescia - Studio M.T.</title>
      <meta name="description" content="Consulenza fiscale, contabilità, bilanci, dichiarazioni fiscali e consulenza aziendale a Brescia. Scopri i servizi dello Studio M.T. Mingardi Claudia." />

      <section className="section-padding bg-muted pattern-dots">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">Servizi</span>
            <h1 className="text-3xl md:text-5xl font-bold mt-3 mb-4">I nostri servizi professionali</h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Un'offerta completa di servizi di consulenza fiscale e contabile, pensata per rispondere alle esigenze di imprese e professionisti a Brescia.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-6xl mx-auto space-y-24">
          {SERVICES.map((service, i) => {
            const reversed = i % 2 !== 0;
            return (
              <ScrollReveal key={service.id}>
                <div className={`flex flex-col ${reversed ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-10`}>
                  <div className="md:w-1/2">
                    <div className="rounded-xl overflow-hidden shadow-lg">
                      <img
                        src={SERVICE_IMAGES[service.imageKey]}
                        alt={service.title + " - commercialista Brescia"}
                        className="w-full aspect-[4/3] object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="md:w-1/2">
                    <span className="text-primary text-sm font-semibold tracking-widest uppercase">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold mt-2 mb-4">{service.title}</h2>
                    <p className="text-muted-foreground text-base leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <Link
                      to="/contatti"
                      className="inline-block gradient-cta text-primary-foreground font-medium px-6 py-3 rounded-lg transition-opacity duration-200 hover:opacity-90"
                    >
                      Richiedi Informazioni
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      <section className="section-padding bg-muted">
        <ScrollReveal>
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/2">
              <img
                src={infoImage}
                alt="Biblioteca professionale dello studio commercialista"
                className="rounded-xl shadow-lg w-full"
                loading="lazy"
              />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Competenza consolidata</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Lo Studio M.T. Mingardi Claudia si avvale di professionisti qualificati e costantemente aggiornati sulle evoluzioni normative e fiscali.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Ogni cliente riceve un'assistenza dedicata, costruita sulle specifiche necessità della propria realtà professionale o aziendale.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </Layout>
  );
};

export default Servizi;
