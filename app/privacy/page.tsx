'use client'
import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'
import PageHeader from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { site } from '@/lib/site'

export default function PrivacyPage() {
  const { language } = useLanguage()

  const controller = `${site.owner}\n${site.name}\n${site.street}\n${site.postalCode} ${site.city}`

  const content = {
    de: {
      title: 'Datenschutzerklärung',
      sections: [
        {
          title: '1. Verantwortlicher',
          body: `${controller}\nTelefon: ${site.phoneDisplay}\nE-Mail: ${site.email}`,
        },
        {
          title: '2. Worum es geht',
          body: 'Auf dieser Website stelle ich mein Angebot als Webdesigner vor. Personenbezogene Daten verarbeite ich nur, soweit das für den Betrieb der Seite und für deine Anfrage nötig ist. Cookies setzt die Seite nicht.',
        },
        {
          title: '3. Hosting durch Vercel',
          body: 'Die Website liegt bei Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA. Beim Aufruf einer Seite verarbeitet Vercel technisch nötige Daten wie IP-Adresse, Datum und Uhrzeit, die aufgerufene Adresse und den Browsertyp. Das dient dem sicheren und stabilen Betrieb der Seite.\n\nRechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse ist eine erreichbare und sichere Website.\n\nVercel kann Daten in die USA übertragen. Vercel ist nach dem EU-US Data Privacy Framework zertifiziert.',
        },
        {
          title: '4. Kontaktformular und Fragebogen',
          body: 'Schickst du mir eine Nachricht über das Kontaktformular oder füllst du den Fragebogen aus, verarbeite ich die Angaben, die du dort machst: Name, E-Mail-Adresse und deine Nachricht beziehungsweise deine Antworten. Ich nutze sie nur, um deine Anfrage zu beantworten und ein mögliches Projekt mit dir zu planen. Ich gebe sie nicht weiter.\n\nMit der Anfrage kommt bei mir auch an, wie du auf die Seite gefunden hast: Kampagnenangaben aus dem Link (utm-Parameter), ob du über eine Anzeige bei Google, Meta oder Microsoft gekommen bist, der Name der Website, von der du kamst, und die erste Seite, die du hier aufgerufen hast. Diese Angaben stehen nur im Arbeitsspeicher deines Browsers. Auf deinem Gerät wird dafür nichts gespeichert, und ohne Anfrage wird nichts davon übertragen.\n\nDie Angaben gehen als E-Mail an mein Postfach bei Google (Gmail). Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Google kann Daten auch in den USA verarbeiten. Die Google LLC ist nach dem EU-US Data Privacy Framework zertifiziert.\n\nRechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO, wenn es um einen möglichen Auftrag geht, sonst Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse ist, Anfragen beantworten zu können. Für die Angaben zur Herkunft gilt Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse ist zu wissen, über welche Wege Anfragen zu mir finden.\n\nIch lösche die Angaben, sobald deine Anfrage erledigt ist. Wird daraus ein Auftrag, bewahre ich die Unterlagen so lange auf, wie es die steuer- und handelsrechtlichen Fristen verlangen.',
        },
        {
          title: '5. E-Mail, Telefon und WhatsApp',
          body: 'Schreibst du mir eine E-Mail oder rufst du an, gilt dasselbe wie beim Kontaktformular.\n\nSchreibst du mir über WhatsApp, läuft die Nachricht über WhatsApp Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Irland. Dort gelten zusätzlich die Datenschutzbestimmungen von WhatsApp. Wenn du das nicht möchtest, nimm lieber E-Mail, Telefon oder das Formular.',
        },
        {
          title: '6. Schriften und Sprachwahl',
          body: 'Alle Schriften liegen auf dem Server dieser Website. Beim Aufruf entsteht keine Verbindung zu Google Fonts oder anderen Schriftanbietern.\n\nWechselst du die Sprache, merkt sich dein Browser diese Wahl im lokalen Speicher (localStorage). Dabei wird nichts an mich übertragen. Das ist für die Funktion nötig, die du ausdrücklich nutzt (§ 25 Abs. 2 Nr. 2 TDDDG).',
        },
        {
          title: '7. Keine Analysewerkzeuge und keine Werbe-Tracker',
          body: 'Ich setze keine Analyse- oder Trackingwerkzeuge wie Google Analytics ein, binde keine Zählpixel von Werbeplattformen ein und gebe keine Daten zu Werbezwecken weiter. Woher eine Anfrage kommt, erfahre ich nur aus der Anfrage selbst (Abschnitt 4).',
        },
        {
          title: '8. Links zu anderen Websites',
          body: 'Die Projektseite verlinkt auf Websites meiner Kunden. Erst wenn du einen Link anklickst, verlässt du diese Seite. Ab dann gilt die Datenschutzerklärung der jeweiligen Website.',
        },
        {
          title: '9. Deine Rechte',
          body: `Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15 bis 21 DSGVO). Eine kurze Nachricht an ${site.email} genügt.\n\nDu kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren. Für mich zuständig ist das Bayerische Landesamt für Datenschutzaufsicht, Promenade 18, 91522 Ansbach.`,
        },
      ],
      lastUpdated: 'Stand: Dezember 2026',
      imprintHint: 'Angaben zum Anbieter stehen im ',
      imprintLink: 'Impressum',
    },
    en: {
      title: 'Privacy Policy',
      sections: [
        {
          title: '1. Controller',
          body: `${controller}\nPhone: ${site.phoneDisplay}\nEmail: ${site.email}`,
        },
        {
          title: '2. What this is about',
          body: 'On this website I present my services as a web designer. I only process personal data as far as it is needed to run the site and to handle your request. The site does not set cookies.',
        },
        {
          title: '3. Hosting by Vercel',
          body: 'The website is hosted by Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA. When you open a page, Vercel processes technically necessary data such as your IP address, date and time, the requested address and your browser type. This keeps the site secure and stable.\n\nLegal basis: Art. 6 (1) (f) GDPR. My legitimate interest is a reachable and secure website.\n\nVercel may transfer data to the USA. Vercel is certified under the EU-US Data Privacy Framework.',
        },
        {
          title: '4. Contact form and questionnaire',
          body: 'If you send me a message through the contact form or fill out the questionnaire, I process the details you enter there: name, email address and your message or answers. I only use them to reply to your request and to plan a possible project with you. I do not pass them on.\n\nYour request also tells me how you found the site: campaign details from the link (utm parameters), whether you came through an ad on Google, Meta or Microsoft, the name of the website you came from, and the first page you opened here. These details only exist in your browser\'s working memory. Nothing is stored on your device for this, and nothing is sent unless you submit a request.\n\nThe details reach my mailbox at Google (Gmail) by email. The provider is Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland. Google may also process data in the USA. Google LLC is certified under the EU-US Data Privacy Framework.\n\nLegal basis: Art. 6 (1) (b) GDPR where a possible order is concerned, otherwise Art. 6 (1) (f) GDPR. My legitimate interest is being able to answer requests. For the details about where you came from, Art. 6 (1) (f) GDPR applies. My legitimate interest is knowing which paths lead to requests.\n\nI delete the details once your request is settled. If it leads to an order, I keep the records for as long as tax and commercial law requires.',
        },
        {
          title: '5. Email, phone and WhatsApp',
          body: 'If you email or call me, the same applies as for the contact form.\n\nIf you write to me on WhatsApp, the message goes through WhatsApp Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Ireland, and WhatsApp\'s privacy policy applies as well. If you do not want that, please use email, phone or the form instead.',
        },
        {
          title: '6. Fonts and language choice',
          body: 'All fonts are served from this website\'s own server. Opening the site does not connect you to Google Fonts or any other font provider.\n\nIf you switch the language, your browser stores that choice in local storage. Nothing is sent to me. This is necessary for a function you actively use (§ 25 (2) no. 2 TDDDG).',
        },
        {
          title: '7. No analytics tools, no ad trackers',
          body: 'I do not use analytics or tracking tools such as Google Analytics, I do not embed tracking pixels from ad platforms, and I do not pass on data for advertising. I only learn where a request came from through the request itself (section 4).',
        },
        {
          title: '8. Links to other websites',
          body: 'The work page links to my clients\' websites. You only leave this site when you click such a link. From then on, that website\'s privacy policy applies.',
        },
        {
          title: '9. Your rights',
          body: `You have the right to access, rectification, erasure, restriction of processing, data portability and objection (Art. 15 to 21 GDPR). A short message to ${site.email} is enough.\n\nYou can also lodge a complaint with a data protection authority. The authority responsible for me is the Bayerisches Landesamt für Datenschutzaufsicht, Promenade 18, 91522 Ansbach, Germany.`,
        },
      ],
      lastUpdated: 'As of: December 2026',
      imprintHint: 'Details about the provider are in the ',
      imprintLink: 'imprint',
    },
  }[language]

  return (
    <>
      <PageHeader title={content.title} />

      <Section>
        <div className="max-w-prose space-y-10">
          {content.sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-4 text-display-sm font-semibold text-ink">{section.title}</h2>
              <p className="whitespace-pre-line leading-relaxed text-ink-secondary">
                {section.body}
              </p>
            </section>
          ))}

          <p className="border-t border-line-subtle pt-8 text-sm text-ink-muted">
            {content.lastUpdated}. {content.imprintHint}
            <Link href="/imprint" className="underline underline-offset-2 hover:text-brand">
              {content.imprintLink}
            </Link>
            .
          </p>
        </div>
      </Section>
    </>
  )
}
