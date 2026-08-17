import './index.css'

const QuestionNumberItem = ({
  questionNumber,
  isActive,
  isAnswered,
  onClick,
}) => {
  const className = `question-number ${
    isActive ? 'active-question' : ''
  } ${isAnswered ? 'answered-question' : ''}`

  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
    >
      {questionNumber}
    </button>
  )
}

export default QuestionNumberItem