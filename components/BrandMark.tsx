export default function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="0.6" y="0.6" width="30.8" height="30.8" rx="5.2" fill="#122a30" stroke="#3d6468" strokeWidth="1.2" />
      <rect x="7.3" y="7.1" width="3.7" height="17.8" rx="0.45" fill="#f1f5f4" />
      <rect x="21" y="7.1" width="3.7" height="17.8" rx="0.45" fill="#f1f5f4" />
      <rect x="7.3" y="14.15" width="17.4" height="3.5" rx="0.45" fill="#f1f5f4" />
    </svg>
  )
}
