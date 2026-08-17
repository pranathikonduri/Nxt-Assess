import {useNavigate} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const Home = () => {
  const navigate = useNavigate()

  const onClickStartAssessment = () => {
    navigate('/assessment')
  }

  return (
    <div className="home-container">
      <Header />

      <div className="home-content">
        <div className="home-text-container">
          <h1>Test your knowledge and skills</h1>

          <p>
            Take the assessment and find out how much you know.
          </p>

          <button
            type="button"
            className="start-assessment-button"
            onClick={onClickStartAssessment}
          >
            Start Assessment
          </button>
        </div>

        {/* <div className="home-image-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-assess-home-img.png"
            alt="assessment"
            className="assessment-image"
          />
        </div> */}
      </div>
    </div>
  )
}

export default Home