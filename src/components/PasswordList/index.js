import PasswordItem from '../PasswordItem'
import './index.css'

const PasswordList = props => {
  const {
    passwordsList,
    totalCount,
    deletePassword,
    showPasswords,
    toggleShowPasswords,
    searchInput,
    onChangeSearch,
  } = props

  return (
    <div className="passwords-section">
      {/* Header */}
      <div className="passwords-header">
        <div className="title-count">
          <h1 className="title">Your Passwords</h1>
          <p className="count">{totalCount}</p>
        </div>

        {/* Search */}
        <div className="search-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
            alt="search"
            className="search-icon"
          />
          <input
            type="search"
            value={searchInput}
            onChange={onChangeSearch}
            className="search-input"
          />
        </div>
      </div>

      <hr className="line" />

      {/* Checkbox */}
      <div className="checkbox-container">
        <input
          type="checkbox"
          id="showPasswords"
          onChange={toggleShowPasswords}
        />
        <label htmlFor="showPasswords">Show passwords</label>
      </div>

      {/* List */}
      {passwordsList.length === 0 ? (
        <div className="no-passwords">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
            alt="no passwords"
            className="no-passwords-img"
          />
          <p className="no-passwords-text">No Passwords</p>
        </div>
      ) : (
        <ul className="passwords-list">
          {passwordsList.map(each => (
            <PasswordItem
              key={each.id}
              details={each}
              deletePassword={deletePassword}
              showPasswords={showPasswords}
            />
          ))}
        </ul>
      )}
    </div>
  )
}

export default PasswordList