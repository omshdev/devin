import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
export default function AuthCallback() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    const finish = async () => {
      if (!supabase) { setError('Supabase is not configured.'); return }
      const params = new URLSearchParams(window.location.search)
      const providerError = params.get('error_description') || params.get('error')
      if (providerError) { setError(providerError); return }
      const code = params.get('code')
      if (code) {
        const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)
        if (exchangeError) { if (active) setError(exchangeError.message); return }
      }
      const { data, error: sessionError } = await supabase.auth.getSession()
      if (sessionError) { if (active) setError(sessionError.message); return }
      if (data.session && active) navigate('/dashboard', { replace: true })
      else if (active) setError('No active session was returned by the authentication provider.')
    }
    finish().catch(e => active && setError(e instanceof Error ? e.message : 'Authentication callback failed.'))
    return () => { active = false }
  }, [navigate])
  return <div className="screen-loader"><div className="spinner"/><span>{error ? 'Sign in could not be completed.' : 'Finishing secure sign in…'}</span>{error && <div className="callback-error"><p>{error}</p><Link className="text-link" to="/login">Back to sign in</Link></div>}</div>
}
