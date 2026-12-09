import { useEffect, useState } from 'react'
import DeleteModal from './components/DeleteModal'
import PictureForm from './components/PictureForm'
import PictureList from './components/PictureList'
import './style/gallery.css'

const STORAGE_KEY = 'pictures'
const API_URL = 'https://jsonplaceholder.typicode.com/photos'

function getSavedPictures() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : null
  } catch { return null }
}

function savePictures(list) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)) } catch {}
}

async function fetchPicturesFromApi() {
  const res = await fetch(API_URL)
  if (!res.ok) throw new Error('Failed to load pictures')
  const data = await res.json()
  return Array.isArray(data) ? data.slice(0, 12) : []
}

const App = () => {
  const [pictures, setPictures] = useState(() => getSavedPictures() || [])
  const [loading, setLoading] = useState(() => getSavedPictures() === null)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editPicture, setEditPicture] = useState(null)
  const [deletePicture, setDeletePicture] = useState(null)
  const [successMsg, setSuccessMsg] = useState('')

  useEffect(() => {
    if (getSavedPictures() !== null) return

    let ignore = false
    fetchPicturesFromApi()
      .then((list) => {
        if (ignore) return
        setPictures(list)
        savePictures(list)
        setError('')
        setLoading(false)
      })
      .catch(() => {
        if (ignore) return
        setError('Could not load pictures. Please try again.')
        setLoading(false)
      })
    return () => { ignore = true }
  }, [])

  async function handleRetry() {
    setLoading(true)
    setError('')
    try {
      const list = await fetchPicturesFromApi()
      setPictures(list)
      savePictures(list)
    } catch {
      setError('Could not load pictures. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleAddClick() {
    setSuccessMsg('')
    setEditPicture(null)
    setShowForm(true)
  }

  function handleEditClick(pic) {
    setSuccessMsg('')
    setEditPicture(pic)
    setShowForm(true)
  }

  function handleSavePicture(formValues) {
    let updatedList
    if (editPicture) {
      updatedList = pictures.map((pic) =>
        pic.id === editPicture.id
          ? { ...pic, title: formValues.title, url: formValues.url, thumbnailUrl: formValues.url }
          : pic
      )
      setSuccessMsg('Picture updated successfully.')
    } else {
      const newPic = {
        albumId: 1,
        id: Date.now(),
        title: formValues.title,
        url: formValues.url,
        thumbnailUrl: formValues.url,
      }
      updatedList = [newPic, ...pictures]
      setSuccessMsg('Picture added successfully.')
    }

    setPictures(updatedList)
    savePictures(updatedList)
    setShowForm(false)
    setEditPicture(null)
  }

  function handleConfirmDelete() {
    if (!deletePicture) return
    const updatedList = pictures.filter((pic) => pic.id !== deletePicture.id)
    setPictures(updatedList)
    savePictures(updatedList)
    setDeletePicture(null)
    setSuccessMsg('Picture deleted successfully.')
  }

  return (
    <div className="page">
      <div className="top-bar">
        <div>
          <h1>Picture Gallery</h1>
          <p>{pictures.length} {pictures.length === 1 ? 'picture' : 'pictures'} in gallery</p>
        </div>
        <button type="button" className="btn-primary" onClick={handleAddClick}>
          Add Picture
        </button>
      </div>

      {successMsg && (
        <div className="msg-box">
          <span>{successMsg}</span>
          <button type="button" onClick={() => setSuccessMsg('')}>X</button>
        </div>
      )}

      {error && (
        <div className="msg-box msg-error">
          <span>{error}</span>
          <button type="button" onClick={handleRetry}>Retry</button>
        </div>
      )}

      {loading ? (
        <div className="empty-box">Loading pictures...</div>
      ) : (
        <PictureList
          pictures={pictures}
          onEdit={handleEditClick}
          onDelete={(pic) => {
            setSuccessMsg('')
            setDeletePicture(pic)
          }}
        />
      )}

      {showForm && (
        <PictureForm
          key={editPicture ? editPicture.id : 'add'}
          editPicture={editPicture}
          onSave={handleSavePicture}
          onCancel={() => {
            setShowForm(false)
            setEditPicture(null)
          }}
        />
      )}

      {deletePicture && (
        <DeleteModal
          picture={deletePicture}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeletePicture(null)}
        />
      )}
    </div>
  )
}

export default App
