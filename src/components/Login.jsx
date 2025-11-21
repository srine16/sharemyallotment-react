export default function Login() {
  return (
    <div className="login-wrapper">
      <div className="login-box">
        <h2>Login</h2>

        <form className="login-form">
          <label> Email:</label>
          <input type="email" className="inputText" />

          <label> Password:</label>
          <input type="password" className="inputText" />

          <button type="submit" className="submitBtn">Login</button>
        </form>

        <p className="info-note">
          *This login does not need full functionality — lab requires UI only.
        </p>
      </div>
    </div>
  );
}
