import { tr } from '../language';
import { useId, useState, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { organization } from '../../content/organization';

const programs = [
  'Ruang kebangsaan',
  'Dialog lintas iman',
  'Kepemimpinan',
  'Kajian bangsa',
  'Jejaring kelembagaan',
  'Pancasila',
];

export function ProgramExplorer() {
  const [active, setActive] = useState(0);
  const id = useId();
  const select = (index: number) => setActive((index + programs.length) % programs.length);
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = {
      ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1,
      Home: 0, End: programs.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (keys[event.key] + programs.length) % programs.length;
    select(next);
    document.getElementById(id + '-tab-' + next)?.focus();
  };

  return (
    <div className="fn-programs">
      <div className="fn-programs__index" role="tablist" aria-label={tr("Pilih program")}>
        {programs.map((name, i) => (
          <button
            type="button" role="tab" key={name}
            id={id + '-tab-' + i}
            aria-selected={active === i}
            aria-controls={id + '-panel'}
            tabIndex={active === i ? 0 : -1}
            onKeyDown={(e) => onKeyDown(e, i)}
            onClick={() => select(i)}
          >
            <span className="n">0{i + 1}</span>
            <span className="t">{tr(name)}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="fn-programs__panel" id={id + '-panel'} role="tabpanel" tabIndex={0} aria-labelledby={id + '-tab-' + active}>
        <span className="fn-programs__num" aria-hidden="true">0{active + 1}</span>
        <div key={active} className="fn-programs__body" aria-live="polite">
          <small>{tr("Program FORNAK · 0")}{active + 1} / 06</small>
          <h3>{tr(programs[active])}</h3>
          <p>{tr(organization.programs[active])}</p>
        </div>
        <div className="fn-programs__ctl">
          <button type="button" aria-label={tr("Program sebelumnya")} onClick={() => select(active - 1)}><ArrowLeft aria-hidden="true" /></button>
          <button type="button" aria-label={tr("Program berikutnya")} onClick={() => select(active + 1)}><ArrowRight aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  );
}
