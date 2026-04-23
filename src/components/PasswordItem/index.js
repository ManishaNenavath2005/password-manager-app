import './index.css'

const PasswordItem = props => {
  const {details, deletePassword, showPasswords} = props
  const {id, website, username, password} = details

  const firstLetter = website[0].toUpperCase()

  return (
    <li className="password-item">
      {/* Circle Initial */}
      <div className="initial-circle">{firstLetter}</div>

      {/* Details */}
      <div className="details">
        <p className="text">{website}</p>
        <p className="text">{username}</p>

        {showPasswords ? (
          <p className="text">{password}</p>   // ✅ Important for test
        ) : (
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
            alt="stars"
            className="stars-img"
          />
        )}
      </div>

      {/* Delete Button */}
      <button
        type="button"
        data-testid="delete"
        className="delete-btn"
        onClick={() => deletePassword(id)}
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
          alt="delete"
        />
      </button>
    </li>
  )
}

export default PasswordItem