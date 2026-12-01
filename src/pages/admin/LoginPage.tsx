// import { useState, type FormEvent } from 'react'
// import { ArrowLeft, Eye, EyeOff } from 'lucide-react'
// import { Link, Navigate, useNavigate } from 'react-router'
// import { Brand } from '../../components/ui/Brand'

// export default function LoginPage() {
//   const navigate = useNavigate()
//   const [error,setError]=useState('')
//   const [showPassword, setShowPassword] = useState(false)
//   if(sessionStorage.getItem('mohur_admin')==='true') return <Navigate to="/admin" replace/>
//   const submit=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const data=new FormData(e.currentTarget);
//   const adminEmail = import.meta.env.VITE_ADMIN_EMAIL
//   const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD
//   if (data.get('email') === adminEmail && data.get('password') === adminPassword)
// {sessionStorage.setItem('mohur_admin','true');navigate('/admin')}else setError('Invalid email or password.')}
//   return <main className="grid min-h-screen bg-[#f2ede4] lg:grid-cols-2"><section className="relative hidden overflow-hidden bg-[#15362f] p-12 text-white lg:flex lg:flex-col lg:justify-between"><Brand light/><div><p className="text-xs uppercase tracking-[.3em] text-[#d8ae72]">Mohur Studio</p><h1 className="mt-5 max-w-lg font-display text-7xl leading-[.92]">Beautiful events, managed simply.</h1></div><p className="text-xs text-white/40">Frontend demonstration workspace</p></section><section className="flex items-center justify-center p-5"><div className="w-full max-w-md"><Link to="/" className="mb-12 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-black/50"><ArrowLeft size={15}/> Back to website</Link><div className="lg:hidden"><Brand/></div><h2 className="mt-9 font-display text-5xl">Welcome back.</h2><p className="mt-3 text-sm text-black/50">Sign in to manage your event websites.</p><form onSubmit={submit} className="mt-7 grid gap-4"><label className="admin-label">Email<input className="admin-input" name="email" type="email" required defaultValue="admin@mohur.demo"/></label><label className="admin-label">Password<input className="admin-input" name="password" type="password" required defaultValue="mohur123"/></label>{error&&<p className="text-sm text-red-700">{error}</p>}<button className="mt-2 rounded-xl bg-[#15362f] px-5 py-4 text-xs font-bold uppercase tracking-widest text-white">Sign in to studio</button></form><p className="mt-6 text-xs leading-5 text-black/40">Prototype only: this sign-in is not secure authentication and should be replaced before production.</p></div></section></main>
// }

import { useState, type FormEvent } from 'react'
import { ArrowLeft, Eye, EyeOff } from 'lucide-react'
import { Link, Navigate, useNavigate } from 'react-router'
import { Brand } from '../../components/ui/Brand'

export default function LoginPage() {
  const navigate = useNavigate()

  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  if (sessionStorage.getItem('mohur_admin') === 'true') {
    return <Navigate to="/admin" replace />
  }

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const data = new FormData(e.currentTarget)

    const adminEmail = import.meta.env.VITE_ADMIN_EMAIL
    const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD

    if (
      data.get('email') === adminEmail &&
      data.get('password') === adminPassword
    ) {
      sessionStorage.setItem('mohur_admin', 'true')
      navigate('/admin')
    } else {
      setError('Invalid email or password.')
    }
  }

  return (
    <main className="grid min-h-screen bg-[#f2ede4] lg:grid-cols-2">

      {/* Left Branding Section */}
      <section className="relative hidden overflow-hidden bg-[#15362f] p-12 text-white lg:flex lg:flex-col lg:justify-between">

        <Brand light />

        <div>
          <p className="text-xs uppercase tracking-[.3em] text-[#d8ae72]">
            Mohur Studio
          </p>

          <h1 className="mt-5 max-w-lg font-display text-7xl leading-[.92]">
            Beautiful events, managed simply.
          </h1>
        </div>

        <p className="text-xs text-white/40">
          Frontend demonstration workspace
        </p>

      </section>

      {/* Login Section */}
      <section className="flex items-center justify-center p-5">

        <div className="w-full max-w-md">

          <Link
            to="/"
            className="mb-12 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-black/50"
          >
            <ArrowLeft size={15} />
            Back to website
          </Link>

          <div className="lg:hidden">
            <Brand />
          </div>

          <h2 className="mt-9 font-display text-5xl">
            Welcome back.
          </h2>

          <p className="mt-3 text-sm text-black/50">
            Sign in to manage your event websites.
          </p>

          {/* Login Form */}
          <form onSubmit={submit} className="mt-7 grid gap-4">

            {/* Email Field */}
            <label className="admin-label">
              Email

              <input
                className="admin-input"
                name="email"
                type="email"
                placeholder="Enter your email"
                autoComplete="username"
                required
              />
            </label>

            {/* Password Field with Eye Icon */}
            <label className="admin-label">
              Password

              <div className="relative">

                <input
                  className="admin-input pr-12"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-black/50 transition-colors hover:text-[#15362f]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>

              </div>
            </label>

            {/* Error Message */}
            {error && (
              <p className="text-sm text-red-700" role="alert">
                {error}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-2 rounded-xl bg-[#15362f] px-5 py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#20483e]"
            >
              Sign in to studio
            </button>

          </form>

          <p className="mt-6 text-xs leading-5 text-black/40">
            Prototype only: this sign-in is not secure authentication
            and should be replaced before production.
          </p>

        </div>

      </section>

    </main>
  )
}
