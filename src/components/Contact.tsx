// Contacto: solo un enlace mailto (abre la app de correo de la persona). La página no envía nada.
// El formulario "de demo" de la V5 se quitó: no enviaba datos y solo agregaba ruido al inicio limpio.
// OJO: hello@dialonso.codes todavía no recibe correo (no hay registros MX). Pendiente antes de publicar.
import type { HomeContent } from "@/content/types";
import Section, { SectionHead } from "./Section";

export const CONTACT_EMAIL = "hello@dialonso.codes";

export default function Contact({ contact }: { contact: HomeContent["contact"] }) {
  return (
    <Section id="contact" accent="purple" wrapClassName="contact-v6">
      <SectionHead id="contact" eyebrow={`${contact.cmd} ${CONTACT_EMAIL}`} cmd title={contact.title} lead={contact.lead} />
      <a className="mail-link reveal" href={`mailto:${CONTACT_EMAIL}`}>
        {CONTACT_EMAIL} <span className="arrow" aria-hidden="true">&rarr;</span>
      </a>
      <p className="mail-note reveal">{contact.mailNote}</p>
    </Section>
  );
}
