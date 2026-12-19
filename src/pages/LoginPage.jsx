import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '@/lib/api'
import { setToken } from '@/lib/auth'
import { Button } from '@/components/ui/button'
import FormField from '@/components/FormField'

function LoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})
    setMessage('')
    setLoading(true)
    try {
      const res = await api.post('/auth/login', form)
      setToken(res.data.data.token)
      navigate('/')
    } catch (error) {
      const data = error.response?.data
      const fieldErrors = {}
      data?.errors?.forEach((err) => {
        fieldErrors[err.field] = err.message
      })
      setErrors(fieldErrors)
      setMessage(data?.message || 'Cannot reach the server. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F6F1E7] text-[#1B1711] flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold">Log in</h1>
        <FormField label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} />
        <FormField label="Password" name="password" type="password" value={form.password} onChange={handleChange} error={errors.password} />
        {message && <p className="text-sm text-[#A6432D]">{message}</p>}
        <Button type="submit" disabled={loading} className="w-full bg-[#D09A2E] text-[#1B1711] hover:bg-[#D09A2E]/80">
          {loading ? 'Logging in...' : 'Log in'}
        </Button>
        <p className="text-sm">
          New here? <Link to="/register" className="underline">Create an account</Link>
        </p>
      </form>
    </div>
  )
}

export default LoginPage
