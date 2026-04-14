import { Link } from "react-router-dom";

const NotFoundPage = () => (
  <section className="auth-shell">
    <div className="auth-card">
      <span className="eyebrow">404</span>
      <h1>That page is missing too</h1>
      <p>The page you requested could not be found. Head back to the portal home.</p>
      <Link className="primary-button" to="/">
        Go home
      </Link>
    </div>
  </section>
);

export default NotFoundPage;
