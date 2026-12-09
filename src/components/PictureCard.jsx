import { useState } from 'react'

const PictureCard = ({ picture, onEdit, onDelete }) => {
  const imgSrc = picture.url || picture.thumbnailUrl || ''
  const [imgError, setImgError] = useState(false)

  return (
    <div className="card">
      {imgSrc && !imgError ? (
        <img
          src={imgSrc}
          alt={picture.title || 'Gallery picture'}
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="empty-box card-empty">Image unavailable</div>
      )}

      <h3>{picture.title}</h3>

      <div className="card-actions">
        <button type="button" onClick={() => onEdit(picture)}>
          Edit
        </button>
        <button type="button" className="btn-danger" onClick={() => onDelete(picture)}>
          Delete
        </button>
      </div>
    </div>
  )
}

export default PictureCard
