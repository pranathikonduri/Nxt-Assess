import './index.css'

const ButtonOptionItem = ({option, isSelected, onSelect}) => {
  const className = `button-option ${
    isSelected ? 'selected-button-option' : ''
  }`

  return (
    <button
      type="button"
      className={className}
      onClick={onSelect}
    >
      <span className="option-label">
        {option.text}
      </span>
    </button>
  )
}

export default ButtonOptionItem