const DeleteModal = ({ picture, onConfirm, onCancel }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-top">
          <h2>Delete Picture</h2>
          <button type="button" onClick={onCancel}>X</button>
        </div>

        <p>Are you sure you want to delete "{picture?.title}"?</p>

        <div className="modal-actions">
          <button type="button" onClick={onCancel}>Cancel</button>
          <button type="button" className="btn-danger" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeleteModal
