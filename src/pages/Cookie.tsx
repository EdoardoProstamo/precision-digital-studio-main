import Layout from "@/components/Layout";
import { SITE_CONFIG } from "@/lib/siteConfig";

const Cookie = () => {
  return (
    <Layout>
      <title>Cookie Policy | Studio M.T. Mingardi Claudia Srl</title>

      <section className="section-padding">
        <div className="max-w-3xl mx-auto prose prose-sm">
          <h1 className="text-3xl font-bold mb-8">Cookie Policy</h1>

          <p className="text-muted-foreground leading-relaxed mb-6">
            La presente Cookie Policy descrive le tipologie di cookie utilizzati dal sito web di <strong>{SITE_CONFIG.name}</strong> e le modalità con cui l'utente può gestirli.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">1. Cosa sono i Cookie</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            I cookie sono piccoli file di testo che vengono memorizzati sul dispositivo dell'utente durante la navigazione. Servono a migliorare l'esperienza di navigazione e a raccogliere informazioni statistiche aggregate.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">2. Tipologie di Cookie Utilizzati</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Il presente sito utilizza esclusivamente:
          </p>
          <ul className="text-muted-foreground space-y-2 mb-6 list-disc pl-6">
            <li><strong>Cookie tecnici:</strong> necessari al corretto funzionamento del sito, non richiedono il consenso dell'utente.</li>
            <li><strong>Cookie di sessione:</strong> eliminati automaticamente alla chiusura del browser.</li>
          </ul>

          <h2 className="text-xl font-bold mt-8 mb-4">3. Cookie di Terze Parti</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Il sito non utilizza cookie di profilazione né cookie di terze parti a fini pubblicitari.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">4. Gestione dei Cookie</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            L'utente può gestire le preferenze relative ai cookie direttamente tramite le impostazioni del proprio browser. La disattivazione dei cookie tecnici potrebbe compromettere alcune funzionalità del sito.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">5. Contatti</h2>
          <p className="text-muted-foreground leading-relaxed">
            Per informazioni sulla presente Cookie Policy, contattare il Titolare all'indirizzo email {SITE_CONFIG.email} o al numero {SITE_CONFIG.phoneDisplay}.
          </p>

          <p className="text-muted-foreground text-sm mt-12 border-t border-border pt-6">
            Ultimo aggiornamento: Febbraio 2026
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Cookie;
