import { useNavigate } from 'react-router-dom'
import { clearToken } from '@/lib/auth'
import { Button } from '@/components/ui/button'

function HomePage() {
  const navigate = useNavigate()

  const handleLogout = () => {
    clearToken()
    navigate('/login')
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Local Skilled Worker Finder</h1>
      <Button className="mt-4">Find a worker</Button>
      <Button variant="outline" className="mt-4 ml-2" onClick={handleLogout}>
        Log out
      </Button>
    </div>
  )
}

export default HomePage
