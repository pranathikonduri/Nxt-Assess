import {useContext, useEffect, useState} from 'react'
import {useNavigate} from 'react-router-dom'
import Header from '../Header'
import AssessmentConfiguration from '../AssessmentConfiguration'
import Timer from '../Timer'
import QuestionPalette from '../QuestionPalette'
import Question from '../Question'
import {EvaluationContext} from '../../context/EvaluationContext'
import './index.css'

const questionsApiUrl = '/api/assess/questions'

const Assessment = () => {
  const navigate = useNavigate()

  const {
    questions,
    setQuestions,
    setScore,
    setTimeTaken,
    setIsTimeUp,
  } = useContext(EvaluationContext)

  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [activeQuestion, setActiveQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [startTime, setStartTime] = useState(0)

  const getQuestions = async () => {
    setIsLoading(true)
    setHasError(false)

    try {
      const response = await fetch(questionsApiUrl)

      if (!response.ok) {
        throw new Error('Failed to fetch questions')
      }

      const data = await response.json()

      setQuestions(data.questions)
      setActiveQuestion(0)
      setAnswers({})
      setScore(0)
      setTimeTaken(0)
      setIsTimeUp(false)
      setStartTime(Date.now())
      setIsLoading(false)
    } catch (error) {
      console.log('Questions error:', error)
      setIsLoading(false)
      setHasError(true)
    }
  }

  useEffect(() => {
    getQuestions()
  }, [])

  const onSelectAnswer = optionId => {
    setAnswers(prevAnswers => ({
      ...prevAnswers,
      [activeQuestion]: optionId,
    }))
  }

  const calculateScore = () => {
    let currentScore = 0

    questions.forEach((question, index) => {
      const selectedOptionId = answers[index]

      const correctOption = question.options.find(
        option =>
          option.is_correct === true ||
          option.is_correct === 'true',
      )

      if (
        correctOption &&
        selectedOptionId === correctOption.id
      ) {
        currentScore += 1
      }
    })

    return currentScore
  }

  const submitAssessment = timeUp => {
    const finalScore = calculateScore()

    const elapsedSeconds = Math.floor(
      (Date.now() - startTime) / 1000,
    )

    setScore(finalScore)
    setTimeTaken(timeUp ? 600 : elapsedSeconds)
    setIsTimeUp(timeUp)

    navigate('/results', {replace: true})
  }

  const onTimerEnd = () => {
    submitAssessment(true)
  }

  const onClickSubmit = () => {
    submitAssessment(false)
  }

  const onClickNext = () => {
    if (activeQuestion < questions.length - 1) {
      setActiveQuestion(prevQuestion => prevQuestion + 1)
    }
  }

  if (isLoading) {
    return (
      <div className="loader-container" data-testid="loader">
        <div className="loader" />
      </div>
    )
  }

  if (hasError) {
    return (
      <div className="failure-view">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-assess-failure-img.png"
          alt="failure view"
          className="failure-image"
        />

        <h1>Something went wrong</h1>

        <p>Unable to fetch questions. Please try again.</p>

        <button type="button" onClick={getQuestions}>
          Retry
        </button>
      </div>
    )
  }

  if (questions.length === 0) {
    return null
  }

  const currentQuestion = questions[activeQuestion]
  const selectedOption = answers[activeQuestion]

  const answeredCount = Object.keys(answers).length
  const unansweredCount =
    questions.length - answeredCount

  return (
    <div className="assessment-container">
      <Header />

      <AssessmentConfiguration
        answeredCount={answeredCount}
        unansweredCount={unansweredCount}
      />

      <Timer
        duration={600}
        onTimerEnd={onTimerEnd}
      />

      <QuestionPalette
        questions={questions}
        activeQuestion={activeQuestion}
        answers={answers}
        onSelectQuestion={setActiveQuestion}
      />

      <Question
        question={currentQuestion}
        selectedOption={selectedOption}
        onSelectOption={onSelectAnswer}
      />

      <div className="assessment-actions">
        {activeQuestion < questions.length - 1 && (
          <button
            type="button"
            onClick={onClickNext}
          >
            Next Question
          </button>
        )}

        <button
          type="button"
          onClick={onClickSubmit}
        >
          Submit Assessment
        </button>
      </div>
    </div>
  )
}

export default Assessment