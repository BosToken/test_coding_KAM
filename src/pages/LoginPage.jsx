import { useState } from 'react'
import Alert from 'react-bootstrap/Alert'
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import Form from 'react-bootstrap/Form'

import InputField from '../components/input/Bootstrap'
import { login } from '../api/auth'
import { saveAuth } from '../utils/auth'

function LoginPage({ onSuccess }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const data = await login({ username, password })
      saveAuth(data)
      onSuccess()
    } catch (err) {
      setError(err.response?.data?.error || 'Gagal login. Coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="d-flex justify-content-center py-5">
      <Card className="shadow-sm" style={{ width: '100%', maxWidth: '420px' }}>
        <Card.Body>
          <Card.Title as="h1" className="h4 mb-4">Masuk</Card.Title>

          <Form onSubmit={handleSubmit}>
            <InputField
              id="username"
              label="Username"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <InputField
              id="password"
              label="Password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <Alert variant="danger">{error}</Alert>}

            <Button type="submit" variant="primary" className="w-100" disabled={loading}>
              {loading ? 'Memproses...' : 'Login'}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  )
}

export default LoginPage
