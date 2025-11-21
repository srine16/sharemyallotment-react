export default function Help() {
  return (
    <div className="help-page">
      <h1>Help & Support</h1>
      <p className="intro">
        Need assistance? Below you’ll find answers to common questions about using the ShareMyAllotment platform.
      </p>

      <section className="help-section">
        <h2>📝 Creating an Account</h2>
        <p>
          To register, go to the <strong>Register</strong> page and provide your name, email, and a secure password.
          You must also accept the Terms of Use and Privacy Policy to complete your registration.
        </p>
      </section>

      <section className="help-section">
        <h2>🛒 Buying Produce</h2>
        <p>
          Browse the listings posted by allotment owners. When you find produce you're interested in, follow the
          instructions provided by the seller to arrange collection or payment.
        </p>
      </section>

      <section className="help-section">
        <h2>🌱 Selling Produce</h2>
        <p>
          After registering as a seller, you can list your fresh produce for others to view. Make sure to include clear
          descriptions, prices, and collection details.
        </p>
      </section>

      <section className="help-section">
        <h2>❓ General Questions</h2>
        <ul className="help-list">
          <li>✔ The platform is free to use.</li>
          <li>✔ All produce is managed directly by allotment owners.</li>
          <li>✔ You can update your profile information anytime from your account page.</li>
        </ul>
      </section>

      <section className="help-section">
        <h2>📧 Contact Support</h2>
        <p>
          If you can’t find the answer here, please contact our support team at:{" "}
          <strong>support@sharemyallotment.com</strong>
        </p>
      </section>
    </div>
  );
}
