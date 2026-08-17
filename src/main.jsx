import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import EvaluationContextProvider from './context/EvaluationContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EvaluationContextProvider>
      <App />
    </EvaluationContextProvider>
  </StrictMode>,
)