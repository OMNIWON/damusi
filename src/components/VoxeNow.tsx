// Vox-e "cómo funciona hoy": el flujo real (llamada/WhatsApp → entender → carrito → persona →
// terminal), la anatomía del diseño (nodos clicables), el SLM local explicado simple (Feynman),
// el estado real (HUD sobrio, patrón AeroForce), el piloto sombra y las puertas.
// El ESP32 no vive aquí: nota que apunta al archivo del final.
import type { Content } from "@/content/types";
import Section, { SectionHead } from "./Section";
import Anatomy from "./Anatomy";

export default function VoxeNow({ now }: { now: Content["now"] }) {
  return (
    <Section id="now" accent="lilac" wrapClassName="now-wrap">
      <SectionHead id="now" eyebrow={now.eyebrow} title={now.title} lead={now.lead} />
      <h3 className="now-h reveal">{now.flowTitle}</h3>
      <ol className="now-flow">
        {now.flow.map((f, i) => (
          <li key={f.step} className="now-step reveal reveal-quick">
            <span className="now-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <p className="now-step-name">{f.step}</p>
            <p className="now-step-detail">{f.detail}</p>
            <span className="now-where">{f.where}</span>
          </li>
        ))}
      </ol>

      <div className="now-anatomy reveal">
        <h3 className="now-h">{now.anatomyTitle}</h3>
        <p className="now-p muted">{now.anatomyLead}</p>
        <Anatomy anatomy={now.anatomy} />
      </div>

      <div className="now-cols">
        <div className="reveal">
          <h3 className="now-h">{now.slmTitle}</h3>
          {now.slm.map(t => <p key={t} className="now-p">{t}</p>)}
          <div className="now-shadow">
            <h4 className="now-h4">{now.shadowTitle}</h4>
            {now.shadow.map(t => <p key={t} className="now-p now-p-small">{t}</p>)}
          </div>
        </div>
        <div className="now-status reveal">
          <h3 className="now-h">{now.statusTitle}</h3>
          <dl className="hud">
            {now.status.map(s => (<div key={s.k} className="hud-row"><dt>{s.k}:</dt><dd>{s.v}</dd></div>))}
          </dl>
          <h4 className="now-h4">{now.doorsTitle}</h4>
          <dl className="doors">
            {now.doors.map(d => (<div key={d.k} className="door-row"><dt>{d.k}</dt><dd>{d.v}</dd></div>))}
          </dl>
          <p className="now-hw">{now.archiveNote}</p>
        </div>
      </div>
    </Section>
  );
}
