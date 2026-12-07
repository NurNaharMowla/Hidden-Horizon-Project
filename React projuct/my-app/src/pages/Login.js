
import React, { useState } from "react";
import "../App.css";

function Login({
  email, setEmail,
  password, setPassword,
  fullName, setFullName,
  username, setUsername,
  confirmPassword, setConfirmPassword,
  agreeTerms, setAgreeTerms,
  showPassword, setShowPassword,
  showConfirmPassword, setShowConfirmPassword,
  rememberMe, setRememberMe,
  showForgotPassword, setShowForgotPassword
}) {

  const [isSignup, setIsSignup] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");

  // Login & Signup
  const handleSubmit = () => {
    if (!email.includes("@")) {
      alert("Enter a valid email!");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters!");
      return;
    }

    if (isSignup) {
      if (!fullName.trim() || !username.trim()) {
        alert("Enter your name and username!");
        return;
      }

      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      if (!agreeTerms) {
        alert("Please accept Terms & Conditions!");
        return;
      }

      alert("Signup form completed!");
    } else {
      alert("Login demo successful!");
    }
  };

  // Forgot Password
  const handleForgot = () => {
    if (!forgotEmail.includes("@")) {
      alert("Enter a valid email!");
      return;
    }

    alert("Password reset will be connected with backend later.");
    setShowForgotPassword(false);
    setForgotEmail("");
  };

  return (
    <section className="login-page">

      <div className="login-image">
        <h1>{isSignup ? "Join Our Community" : "Welcome Back"}</h1>
        <p>Explore more, discover new places, and be a part of our travel community.</p>
      </div>

      <div className="login-form">

        <h1>HiddenHorizon</h1>

        {showForgotPassword ? (
          <>
            <h2>Forgot Password?</h2>

            <input
              type="email"
              placeholder="Enter your email"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
            />

            <button className="login-submit" onClick={handleForgot}>
              Reset Password
            </button>

            <p className="signup-text">
              <span onClick={() => setShowForgotPassword(false)}>
                Back to Login
              </span>
            </p>
          </>
        ) : (
          <>
            <h2>{isSignup ? "Create Account" : "Login to Your Account"}</h2>

            {isSignup && (
              <>
                <input
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />

                <input
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </>
            )}

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button type="button" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {isSignup && (
              <>
                <div className="password-field">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />

                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <label className="terms-option">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                  />
                  I agree to Terms & Conditions
                </label>
              </>
            )}

            {!isSignup && (
              <div className="login-options">
                <label className="remember-option">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  Remember Me
                </label>

                <button type="button" className="forgot-password" onClick={() => setShowForgotPassword(true)}>
                  Forgot Password?
                </button>
              </div>
            )}

            <button className="login-submit" onClick={handleSubmit}>
              {isSignup ? "Create Account" : "Login"}
            </button>

            <p className="signup-text">
              {isSignup ? "Already have an account?" : "Don't have an account?"}

              <span onClick={() => setIsSignup(!isSignup)}>
                {isSignup ? " Login" : " Sign Up"}
              </span>
            </p>
          </>
        )}

      </div>
    </section>
  );
}

export default Login;

