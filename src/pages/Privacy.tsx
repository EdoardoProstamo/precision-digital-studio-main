import Layout from "@/components/Layout";
import { SITE_CONFIG } from "@/lib/siteConfig";

const Privacy = () => {
  return (
    <Layout>
      <title>Privacy Policy | Studio M.T. Mingardi Claudia Srl</title>

      <section className="section-padding">
        <div className="max-w-3xl mx-auto prose prose-sm">
          <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>

          <p className="text-muted-foreground leading-relaxed mb-6">
            La presente informativa sulla privacy descrive le modalità di raccolta, utilizzo e protezione dei dati personali da parte di <strong>{SITE_CONFIG.name}</strong>, con sede in {SITE_CONFIG.address}, P.IVA {SITE_CONFIG.piva}.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">1. Titolare del Trattamento</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Il Titolare del trattamento dei dati è {SITE_CONFIG.name}, contattabile all'indirizzo email {SITE_CONFIG.email} o al numero {SITE_CONFIG.phoneDisplay}.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">2. Tipologia di Dati Raccolti</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Il sito può raccogliere dati di navigazione (indirizzo IP, browser, pagine visitate) tramite cookie tecnici necessari al funzionamento. Non vengono raccolti dati personali identificativi senza il consenso esplicito dell'utente.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">3. Finalità del Trattamento</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            I dati sono trattati per garantire il corretto funzionamento del sito web, per rispondere a richieste di contatto e per adempiere agli obblighi di legge.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">4. Base Giuridica</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Il trattamento si fonda sul legittimo interesse del Titolare (funzionamento del sito), sul consenso dell'interessato (ove richiesto) e sull'adempimento di obblighi legali.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">5. Conservazione dei Dati</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            I dati personali sono conservati per il tempo strettamente necessario alle finalità per cui sono stati raccolti e in conformità con gli obblighi di legge vigenti.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">6. Diritti dell'Interessato</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Ai sensi del Regolamento UE 2016/679 (GDPR), l'interessato ha diritto di accesso, rettifica, cancellazione, limitazione, portabilità e opposizione al trattamento dei propri dati personali. Per esercitare tali diritti, contattare il Titolare all'indirizzo {SITE_CONFIG.email}.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-4">7. Modifiche alla Privacy Policy</h2>
          <p className="text-muted-foreground leading-relaxed">
            Il Titolare si riserva il diritto di modificare la presente informativa in qualsiasi momento. Le modifiche saranno pubblicate su questa pagina con indicazione della data di ultimo aggiornamento.
          </p>

          <p className="text-muted-foreground text-sm mt-12 border-t border-border pt-6">
            Ultimo aggiornamento: Febbraio 2026
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;
