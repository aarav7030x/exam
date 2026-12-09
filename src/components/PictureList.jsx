import PictureCard from './PictureCard'

const PictureList = ({ pictures, onEdit, onDelete }) => {
  if (pictures.length === 0) {
    return (
      <div className="empty-box">
        <h2>No pictures in the gallery</h2>
        <p>Click Add Picture to add one.</p>
      </div>
    )
  }

  return (
    <div className="gallery-grid">
      {pictures.map((pic) => (
        <PictureCard
          key={`${pic.id}-${pic.url || pic.thumbnailUrl || ''}`}
          picture={pic}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default PictureList
