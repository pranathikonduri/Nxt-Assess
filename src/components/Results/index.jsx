import {useContext} from 'react'
import {useNavigate} from 'react-router-dom'
import Header from '../Header'
import {EvaluationContext} from '../../context/EvaluationContext'
import './index.css'

const Results = () => {
  const navigate = useNavigate()

  const {
    score,
    timeTaken,
    isTimeUp,
    setScore,
    setTimeTaken,
    setIsTimeUp,
  } = useContext(EvaluationContext)

  const onClickReattempt = () => {
    setScore(0)
    setTimeTaken(0)
    setIsTimeUp(false)
    navigate('/assessment', {replace: true})
  }

  return (
    <div className="results-container">
      <Header />

      <div className="results-content">
        {isTimeUp ? (
          <>
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-assess-time-up-img.png"
              alt="time up"
              className="results-image"
            />

            <h1>Time&apos;s Up!</h1>

            <p className="score-text">
              Your Score
            </p>

            <p className="score">
              {score}
            </p>
          </>
        ) : (
          <>
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-assess-submit-img.png"
              alt="submit"
              className="results-image"
            />

            <h1>Assessment Submitted</h1>

            <p className="score-text">
              Your Score
            </p>

            <p className="score">
              {score}
            </p>

            <p className="time-text">
              Time Taken
            </p>

            <p className="time-value">
              {timeTaken} seconds
            </p>
          </>
        )}

        <button
          type="button"
          className="reattempt-button"
          onClick={onClickReattempt}
        >
          Reattempt
        </button>
      </div>
    </div>
  )
}

export default Results