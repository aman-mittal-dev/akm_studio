import { createBrowserRouter } from 'react-router'
import AdminLayout from '../pages/admin/AdminLayout'
import DashboardPage from '../pages/admin/DashboardPage'
import EventFormPage from '../pages/admin/EventFormPage'
import EventsPage from '../pages/admin/EventsPage'
import LoginPage from '../pages/admin/LoginPage'
import RsvpsPage from '../pages/admin/RsvpsPage'
import EventPage from '../pages/EventPage'
import HomePage from '../pages/HomePage'

function NotFound() {
  return <main className="grid min-h-screen place-items-center bg-[#f2ede4] px-5 text-center"><div><p className="text-xs uppercase tracking-[.3em] text-[#a47845]">404</p><h1 className="mt-4 font-display text-6xl">This page has left the party.</h1><p className="mt-4 text-black/50">The link may be incorrect, unpublished or no longer available.</p><a href="/" className="mt-8 inline-block rounded-full bg-[#15362f] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white">Return home</a></div></main>
}

export const router = createBrowserRouter([
  { path: '/', Component: HomePage },
  { path: '/event/:slug', Component: EventPage },
  { path: '/event/:slug/:preview', Component: EventPage },
  { path: '/admin/login', Component: LoginPage },
  {
    path: '/admin', Component: AdminLayout, children: [
      { index: true, Component: DashboardPage },
      { path: 'events', Component: EventsPage },
      { path: 'events/new', Component: EventFormPage },
      { path: 'events/:id/edit', Component: EventFormPage },
      { path: 'rsvps', Component: RsvpsPage },
    ],
  },
  { path: '*', Component: NotFound },
])
