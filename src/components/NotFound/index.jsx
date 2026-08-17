import {useNavigate} from 'react-router-dom'
import './index.css'

const NotFound = () => {
  const navigate = useNavigate()

  const onClickGoHome = () => {
    navigate('/')
  }

  return (
    <div className="not-found-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/not-found-img.png"
        alt="not found"
        className="not-found-image"
      />

      <h1>Page Not Found</h1>

      <p>
        We are sorry, the page you requested could not be found.
      </p>

      <button type="button" onClick={onClickGoHome}>
        Go Home
      </button>
    </div>
  )
}

export default NotFound