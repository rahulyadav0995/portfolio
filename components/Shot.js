// Shows the project image, or a soft placeholder box if there is none yet.
export default function Shot({ src, alt, label }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="shot" src={src} alt={alt} />;
  }
  return <span className="shot shot-empty" aria-hidden="true">{label}</span>;
}
