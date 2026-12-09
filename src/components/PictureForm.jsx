import { useState } from 'react'

function isValidUrl(value) {
  try {
    const parsed = new URL(value)
    const validProtocol = parsed.protocol === 'http:' || parsed.protocol === 'https:'
    const validHost = parsed.hostname.includes('.') || parsed.hostname === 'localhost'
    return validProtocol && validHost
  } catch {
    return false
  }
}

const PictureForm = ({ editPicture, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    title: editPicture?.title || '',
    url: editPicture?.url || editPicture?.thumbnailUrl || '',
  })
  const [errors, setErrors] = useState({})

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()

    const title = formData.title.trim()
    const url = formData.url.trim()
    const nextErrors = {}

    if (!title) {
      nextErrors.title = 'Please enter a picture title.'
    }
    if (!url) {
      nextErrors.url = 'Please enter a picture URL.'
    } else if (!isValidUrl(url)) {
      nextErrors.url = 'Please enter a valid URL starting with http:// or https://.'
    }

    if (nextErrors.title || nextErrors.url) {
      setErrors(nextErrors)
      return
    }

    onSave({ title, url })
  }

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-top">
          <h2>{editPicture ? 'Edit Picture' : 'Add Picture'}</h2>
          <button type="button" onClick={onCancel}>X</button>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="picture-title">Picture Title</label>
          <input
            id="picture-title"
            type="text"
            name="title"
            placeholder="Enter picture title"
            value={formData.title}
            onChange={handleChange}
          />
          {errors.title && <p className="error-text">{errors.title}</p>}

          <label htmlFor="picture-url">Picture URL</label>
          <input
            id="picture-url"
            type="text"
            name="url"
            placeholder="https://example.com/photo.jpg"
            value={formData.url}
            onChange={handleChange}
          />
          {errors.url && <p className="error-text">{errors.url}</p>}

          <div className="modal-actions">
            <button type="button" onClick={onCancel}>Cancel</button>
            <button type="submit" className="btn-primary">
              {editPicture ? 'Save Changes' : 'Add Picture'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PictureForm
