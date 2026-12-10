
import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="auth-container">
      <div className="auth-card">

        <h1>Create Account</h1>
        <p>Start your career journey with us.</p>

        <form onSubmit={(e) => e.preventDefault()}>
          <label>Full Name</label>
          <input type="text" placeholder="Enter full name" required />

          <label>Email Address</label>
          <input type="email" placeholder="Enter email" required />

          <label>Password</label>
          <input type="password" placeholder="Create password" required />

          <label>Confirm Password</label>
          <input type="password" placeholder="Confirm password" required />

          <button type="submit">Create Account</button>
        </form>

        <p>
          Already registered?
          <Link to="/login"> Login</Link>
        </p>

        <Link to="/">Back to Home</Link>

      </div>
    </div>
  );
}

export default Register;
