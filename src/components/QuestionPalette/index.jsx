import QuestionNumberItem from '../QuestionNumberItem'
import './index.css'

const QuestionPalette = ({
  questions,
  activeQuestion,
  answers,
  onSelectQuestion,
}) => (
  <div className="question-palette">
    <h2>Questions</h2>

    <div className="question-numbers">
      {questions.map((question, index) => (
        <QuestionNumberItem
          key={question.id}
          questionNumber={index + 1}
          isActive={index === activeQuestion}
          isAnswered={answers[index] !== undefined}
          onClick={() => onSelectQuestion(index)}
        />
      ))}
    </div>
  </div>
)

export default QuestionPalette