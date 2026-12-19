// lucide-react no incluye el logo de WhatsApp: SVG propio de trazo fino.
export default function WhatsAppIcon({ size = 20, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 21l1.65-4.8A9 9 0 1 1 8 19.5L3 21z" />
      <path d="M9 10c0 3 2.5 5 5 5l1.2-1.2a.6.6 0 0 0 0-.8l-1.3-.9a.6.6 0 0 0-.7 0l-.6.5c-.8-.3-1.6-1.1-1.9-1.9l.5-.6a.6.6 0 0 0 0-.7l-.9-1.3a.6.6 0 0 0-.8 0L9 10z" />
    </svg>
  );
}
