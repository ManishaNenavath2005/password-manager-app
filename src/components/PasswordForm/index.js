import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import './index.css'

class PasswordForm extends Component {
  state = {
    website: '',
    username: '',
    password: '',
  }

  onSubmitForm = e => {
    e.preventDefault()
    const {website, username, password} = this.state
    const {addPassword} = this.props

    const newItem = {
      id: uuidv4(),
      website,
      username,
      password,
    }

    addPassword(newItem)

    this.setState({website: '', username: '', password: ''})
  }

  render() {
    const {website, username, password} = this.state

    return (
      <form className="form" onSubmit={this.onSubmitForm}>
        <h1>Add New Password</h1>

        <div className="input-box">
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
            alt="website"
          />
          <input
            type="text"
            placeholder="Enter Website"
            value={website}
            onChange={e => this.setState({website: e.target.value})}
          />
        </div>

        <div className="input-box">
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
            alt="username"
          />
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={e => this.setState({username: e.target.value})}
          />
        </div>

        <div className="input-box">
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
            alt="password"
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={e => this.setState({password: e.target.value})}
          />
        </div>

        <button type="submit">Add</button>
      </form>
    )
  }
}

export default PasswordForm
