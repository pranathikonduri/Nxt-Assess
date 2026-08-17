import './index.css'

const ImageOptionItem = ({option, isSelected, onSelect}) => {
  const className = `image-option ${
    isSelected ? 'selected-image-option' : ''
  }`

  const options = [
  {
    text: 'flex center',
    image_url: '/flex-center.svg',
  },
  {
    text: 'flex start',
    image_url: '/flex-start.svg',
  },
  {
    text: 'space around',
    image_url: '/space-around.svg',
  },
  {
    text: 'space between',
    image_url: '/space-between.svg',
  },
]
  return (
    <button
      type="button"
      className={className}
      onClick={onSelect}
    >
      <img
        src={option.image_url}
        alt={option.text}
        className="option-image"
      />
      <span>{option.text}</span>
    </button>
  )
}

export default ImageOptionItem