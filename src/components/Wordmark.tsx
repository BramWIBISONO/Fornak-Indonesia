import { sitePath } from '../content/sitePath';

export function Wordmark({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className={`fn-mark ${inverse ? 'fn-mark--inverse' : ''}`}>
      <img
        src={sitePath("/assets/images/logo-fornak-144.webp")}
        width="44"
        height="44"
        alt=""
      />
      <span className="fn-mark__text">
        <strong>FORNAK</strong>
        <small>Indonesia</small>
      </span>
    </span>
  );
}
