import { useState } from 'react'
import { CalendarRange, LayoutDashboard, LogOut, Menu, MessageSquareText, Plus, X } from 'lucide-react'
import { Link, Navigate, NavLink, Outlet, useNavigate } from 'react-router'
import { Brand } from '../../components/ui/Brand'

export default function AdminLayout() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  if (sessionStorage.getItem('mohur_admin') !== 'true') return <Navigate to="/admin/login" replace/>
  const links = [{to:'/admin',label:'Overview',icon:LayoutDashboard,end:true},{to:'/admin/events',label:'Events',icon:CalendarRange},{to:'/admin/rsvps',label:'RSVP responses',icon:MessageSquareText}]
  const logout = () => { sessionStorage.removeItem('mohur_admin'); navigate('/admin/login') }
  return <div className="min-h-screen bg-[#f4f2ed] text-[#1a2926]">
    <aside className={`fixed inset-y-0 left-0 z-40 w-72 bg-[#14342d] p-6 text-white transition-transform lg:translate-x-0 ${open?'translate-x-0':'-translate-x-full'}`}>
      <div className="flex items-center justify-between"><Brand light/><button className="lg:hidden" onClick={()=>setOpen(false)}><X/></button></div>
      <p className="mt-10 px-3 text-[10px] uppercase tracking-[.2em] text-white/35">Workspace</p>
      <nav className="mt-3 grid gap-1">{links.map(({to,label,icon:Icon,end})=><NavLink end={end} to={to} onClick={()=>setOpen(false)} key={to} className={({isActive})=>`flex items-center gap-3 rounded-xl px-3 py-3 text-sm ${isActive?'bg-white text-[#14342d]':'text-white/65 hover:bg-white/10 hover:text-white'}`}><Icon size={18}/>{label}</NavLink>)}</nav>
      <Link to="/admin/events/new" className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-[#d8ae72] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#14342d]"><Plus size={17}/> New event</Link>
      <button onClick={logout} className="absolute bottom-7 left-7 flex items-center gap-2 text-sm text-white/50 hover:text-white"><LogOut size={17}/> Sign out</button>
    </aside>
    {open&&<button aria-label="Close menu" className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={()=>setOpen(false)}/>}
    <div className="lg:pl-72"><header className="flex h-20 items-center justify-between border-b border-black/8 bg-white px-5 sm:px-8"><button className="lg:hidden" onClick={()=>setOpen(true)}><Menu/></button><p className="hidden text-sm text-black/45 sm:block">Event website design studio</p><div className="flex items-center gap-3"><div className="text-right"><p className="text-sm font-semibold">Aman Mittal</p><p className="text-[10px] uppercase tracking-wider text-black/40">Prototype workspace</p></div><div className="grid h-9 w-9 place-items-center rounded-full bg-[#e5d7c3] text-xs font-bold">AM</div></div></header><main className="p-5 sm:p-8"><Outlet/></main></div>
  </div>
}
