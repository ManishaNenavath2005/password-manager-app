import {Component} from 'react'
import PasswordForm from '../PasswordForm'
import PasswordList from '../PasswordList'
import './index.css'

class PasswordManager extends Component {
  state = {
    passwordsList: [],
    showPasswords: false,
    searchInput: '',
  }

  // Add Password
  addPassword = newItem => {
    this.setState(prevState => ({
      passwordsList: [...prevState.passwordsList, newItem],
    }))
  }

  // Delete Password
  deletePassword = id => {
    this.setState(prevState => ({
      passwordsList: prevState.passwordsList.filter(
        each => each.id !== id,
      ),
    }))
  }

  // Toggle Show Passwords
  toggleShowPasswords = () => {
    this.setState(prevState => ({
      showPasswords: !prevState.showPasswords,
    }))
  }

  // Search Input Change
  onChangeSearch = event => {
    this.setState({searchInput: event.target.value})
  }

  render() {
    const {passwordsList, showPasswords, searchInput} = this.state

    // Filtered List
    const filteredList = passwordsList.filter(each =>
      each.website.toLowerCase().includes(searchInput.toLowerCase()),
    )

    return (
      <div className="app-container">
        {/* App Logo */}
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
          className="password-logo"
        />

        {/* Top Section */}
        <div className="password-form-container">
          <PasswordForm addPassword={this.addPassword} />

          {/* Images */}
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"
            alt="password manager"
            className="sm-img"
          />
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
            alt="password manager"
            className="lg-img"
          />
        </div>

        {/* Password List Section */}
        <PasswordList
          passwordsList={filteredList}
          totalCount={passwordsList.length}
          deletePassword={this.deletePassword}
          showPasswords={showPasswords}
          toggleShowPasswords={this.toggleShowPasswords}
          searchInput={searchInput}
          onChangeSearch={this.onChangeSearch}
        />
      </div>
    )
  }
}

export default PasswordManager