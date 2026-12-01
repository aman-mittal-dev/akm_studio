import { Link } from 'react-router'

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`inline-flex items-center gap-3 ${light ? 'text-white' : 'text-[#182b27]'}`}>
      <span className={`grid h-9 w-9 place-items-center rounded-full border text-xs tracking-widest ${light ? 'border-white/40' : 'border-[#b98a53]'}`}>M</span>
      <span className="font-display text-xl tracking-[.18em]">MOHUR</span>
    </Link>
  )
}
