/** Letters in clipped words, so headings can rise one character at a time. */
export default function Split({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`split ${className}`} data-split aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span key={i} aria-hidden="true">
          {i > 0 && ' '}
          <span className="w">{word.split('').map((c, j) => <span className="c" key={j}>{c}</span>)}</span>
        </span>
      ))}
    </span>
  );
}
