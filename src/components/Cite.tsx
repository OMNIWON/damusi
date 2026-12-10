// Cita numerada que salta a la lista de fuentes, por ejemplo [12].
export default function Cite({ n }: { n: number }) {
  return (
    <a className="cite" href={`#src-${n}`}>
      [{n}]
    </a>
  );
}
