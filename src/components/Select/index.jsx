import './index.css'

const Select = ({options, selectedOption, onChange}) => (
  <div className="select-container">
    <select
      className="select-element"
      value={selectedOption || options[0]?.id || ''}
      onChange={event => onChange(event.target.value)}
    >
      {options.map(option => (
        <option key={option.id} value={option.id}>
          {option.text}
        </option>
      ))}
    </select>
  </div>
)

export default Select