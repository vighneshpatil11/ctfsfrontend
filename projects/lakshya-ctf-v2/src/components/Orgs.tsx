/** Institution and organiser marks, shown as supplied on round grounds. */
export default function Orgs({ className = '' }: { className?: string }) {
  return (
    <span className={`orgs ${className}`}>
      <img className="org org-pict" src="./pict-logo.png" alt="Pune Institute of Computer Technology" />
      <img className="org org-cell" src="./cybercell-logo.png" alt="CyberCell Club" />
    </span>
  );
}
