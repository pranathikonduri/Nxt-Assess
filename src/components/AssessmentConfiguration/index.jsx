import './index.css'

const AssessmentConfiguration = ({answeredCount, unansweredCount}) => (
  <div className="assessment-configuration">
    <div className="configuration-item">
      <p className="configuration-count answered-count">
        {answeredCount}
      </p>
      <p className="configuration-label">Answered Questions</p>
    </div>

    <div className="configuration-item">
      <p className="configuration-count unanswered-count">
        {unansweredCount}
      </p>
      <p className="configuration-label">Unanswered Questions</p>
    </div>
  </div>
)

export default AssessmentConfiguration