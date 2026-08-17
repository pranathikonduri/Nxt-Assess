import {useEffect, useState} from 'react'
import {useNavigate} from 'react-router-dom'
import heroImage from '../../assets/hero.png'
import './index.css'

const Login = () => {
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    const jwtToken = localStorage.getItem('jwt_token')

    if (jwtToken) {
      navigate('/', {replace: true})
    }
  }, [navigate])

  const onSubmitLogin = async event => {
    event.preventDefault()
    setErrorMsg('')

    if (username.trim() === '' || password.trim() === '') {
      setErrorMsg('Username and password are required')
      return
    }

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: username.trim(),
          password: password.trim(),
        }),
      })

      const data = await response.json()

      if (response.ok) {
        localStorage.setItem('jwt_token', data.jwt_token)
        navigate('/', {replace: true})
      } else {
        setErrorMsg(data.error_msg || 'Invalid username or password')
      }
    } catch (error) {
      console.log('Login error:', error)
      setErrorMsg('Unable to login. Please try again.')
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-image-container">
          <img
            src={heroImage}
            alt="login"
            className="login-image"
          />
        </div>

        <div className="login-form-container">
          <form className="login-form" onSubmit={onSubmitLogin}>
            <h1 className="login-heading">Login</h1>

            <div className="input-container">
              <label htmlFor="username">USERNAME</label>

              <input
                id="username"
                type="text"
                value={username}
                onChange={event => setUsername(event.target.value)}
                placeholder="Username"
              />
            </div>

            <div className="input-container">
              <label htmlFor="password">PASSWORD</label>

              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={event => setPassword(event.target.value)}
                placeholder="Password"
              />
            </div>

            <div className="show-password-container">
              <input
                id="showPassword"
                type="checkbox"
                checked={showPassword}
                onChange={event =>
                  setShowPassword(event.target.checked)
                }
              />

              <label htmlFor="showPassword">
                Show Password
              </label>
            </div>

            {errorMsg !== '' && (
              <p className="error-message">{errorMsg}</p>
            )}

            <button type="submit" className="login-button">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login