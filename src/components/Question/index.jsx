import ButtonOptionItem from '../ButtonOptionItem'
import ImageOptionItem from '../ImageOptionItem'
import Select from '../Select'
import './index.css'

const Question = ({question, selectedOption, onSelectOption}) => {
  const {
    question_text: questionText,
    options_type: optionsType,
    options,
  } = question

  const renderOptions = () => {
    if (optionsType === 'IMAGE') {
      return (
        <div className="image-options-container">
          {options.map(option => (
            <ImageOptionItem
              key={option.id}
              option={option}
              isSelected={selectedOption === option.id}
              onSelect={() => onSelectOption(option.id)}
            />
          ))}
        </div>
      )
    }

    if (optionsType === 'SINGLE_SELECT') {
      return (
        <Select
          options={options}
          selectedOption={selectedOption}
          onChange={onSelectOption}
        />
      )
    }

    return (
      <div className="button-options-container">
        {options.map(option => (
          <ButtonOptionItem
            key={option.id}
            option={option}
            isSelected={selectedOption === option.id}
            onSelect={() => onSelectOption(option.id)}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="question-container">
      <p className="question-number-text">
        Question
      </p>

      <h1 className="question-text">{questionText}</h1>

      {renderOptions()}
    </div>
  )
}

export default Question