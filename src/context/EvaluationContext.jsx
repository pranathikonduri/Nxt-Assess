import {createContext, useState} from 'react'

export const EvaluationContext = createContext({
  questions: [],
  setQuestions: () => {},
  score: 0,
  setScore: () => {},
  timeTaken: 0,
  setTimeTaken: () => {},
  isTimeUp: false,
  setIsTimeUp: () => {},
})

const EvaluationContextProvider = ({children}) => {
  const [questions, setQuestions] = useState([])
  const [score, setScore] = useState(0)
  const [timeTaken, setTimeTaken] = useState(0)
  const [isTimeUp, setIsTimeUp] = useState(false)

  return (
    <EvaluationContext.Provider
      value={{
        questions,
        setQuestions,
        score,
        setScore,
        timeTaken,
        setTimeTaken,
        isTimeUp,
        setIsTimeUp,
      }}
    >
      {children}
    </EvaluationContext.Provider>
  )
}

export default EvaluationContextProvider