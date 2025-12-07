export default function Loader({ size = 48 }) {
  return (
    <div className="flex items-center justify-center py-6">
      <svg width={size} height={size} viewBox="0 0 50 50" className="animate-spin">
        <circle cx="25" cy="25" r="20" stroke="rgba(255,255,255,0.08)" strokeWidth="5" fill="none" />
        <path d="M45 25a20 20 0 00-20-20" stroke="var(--accent)" strokeWidth="5" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}
