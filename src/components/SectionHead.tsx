interface Props {
  number: string;
  title: string;
  note: string;
  id?: string;
}

export default function SectionHead({ number, title, note, id }: Props) {
  return (
    <div className="sec-head reveal">
      <span className="no" aria-hidden="true">
        {number}
      </span>
      <h2 id={id}>{title}</h2>
      <span className="rule" aria-hidden="true" />
      <span className="note">{note}</span>
    </div>
  );
}
