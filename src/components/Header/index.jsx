import {useNavigate} from 'react-router-dom'
import './index.css'

const Header = () => {
  const navigate = useNavigate()

  const onClickLogo = () => {
    navigate('/')
  }

  const onClickLogout = () => {
    localStorage.removeItem('jwt_token')
    navigate('/login')
  }

  return (
    <header className="header-container">
      <div className="header-content">
        <button
          type="button"
          className="logo-button"
          onClick={onClickLogo}
        >
          <img
            src="/next.png"
            alt="website logo"
            className="website-logo"
          />
          {/* <h1>Nxt Assess</h1> */}
        </button>

        <button
          type="button"
          className="logout-button"
          onClick={onClickLogout}
        >
          Logout
        </button>
      </div>
    </header>
  )
}

export default Header