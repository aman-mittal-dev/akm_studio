import { Link } from 'react-router'

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`inline-flex items-center gap-3 ${light ? 'text-white' : 'text-[#182b27]'}`}>
      <span className={`grid h-9 w-9 place-items-center rounded-full border text-xs tracking-widest ${light ? 'border-white/40' : 'border-[#b98a53]'}`}>A</span>
      <span className="font-display text-xl tracking-[.18em]">AKM STUDIO</span>
    </Link>
  )
}

// ----- Below code is use for logo image import -----

// import { Link } from 'react-router'

// export function Brand({ light = false }: { light?: boolean }) {
//   return (
//     <Link to="/" className={`inline-flex items-center gap-3 ${light ? 'text-white' : 'text-[#182b27]'}`}>
//       <img 
//         src="/images/logo.png" 
//         alt="AKM STUDIO Logo" 
//         className="h-9 w-9 rounded-full object-cover" 
//       />
//       <span className="font-display text-xl tracking-[.18em]">AKM STUDIO</span>
//     </Link>
//   )
// }