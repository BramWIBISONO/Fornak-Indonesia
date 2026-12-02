import type { ReactNode } from 'react';

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="fn-label">{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="fn-sechead">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </header>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  artwork?: ReactNode;
}) {
  return (
    <section className="fn-pagehead">
      <div className="fn-wrap fn-pagehead__grid">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
        </div>
        <p className="fn-pagehead__intro">{intro}</p>
      </div>
    </section>
  );
}
