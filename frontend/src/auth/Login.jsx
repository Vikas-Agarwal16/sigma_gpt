import React, {
  useContext,
  useState,
} from "react";

import "./Login.css";

import { useNavigate } from "react-router-dom";
import { v1 as uuidv1 } from "uuid";

import AuthContext from "../context/AuthContext.jsx";
import MyContext from "../MyContext.jsx";

export default function Login() {
  const navigate = useNavigate();

  // ==============================
  // AUTH CONTEXT
  // ==============================

  const { login } = useContext(AuthContext);


  // ==============================
  // CHAT CONTEXT
  // ==============================

  const {
    setPrevChats,
    setAllThreads,
    setReply,
    setPrompt,
    setNewChat,
    setCurrThreadId,
  } = useContext(MyContext);


  // ==============================
  // FORM STATE
  // ==============================

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);


  // ==============================
  // HANDLE INPUT CHANGE
  // ==============================

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,

      [e.target.name]:
        e.target.value,
    }));
  };


  // ==============================
  // HANDLE LOGIN
  // ==============================

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");


    // ==============================
    // FRONTEND VALIDATION
    // ==============================

    if (
      !formData.email ||
      !formData.password
    ) {
      setError(
        "Please enter email and password"
      );

      return;
    }


    setLoading(true);


    try {
      // ==============================
      // LOGIN API
      // ==============================

      const response = await fetch(
        "https://sigmagptbackend.vercel.app/api/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
        }
      );


      const data =
        await response.json();


      // ==============================
      // HANDLE API ERROR
      // ==============================

      if (!response.ok) {
        throw new Error(
          data.message ||
          "Login failed"
        );
      }


      console.log(
        "Login successful:",
        data
      );


      // ==============================
      // STORE AUTHENTICATION
      // ==============================

      login(
        data.user,
        data.token
      );


      // ==============================
      // CLEAR GUEST CHAT SESSION
      // ==============================

      setPrevChats([]);

      setAllThreads([]);

      setReply(null);

      setPrompt("");

      setNewChat(true);


      // ==============================
      // CREATE FRESH THREAD
      // ==============================

      setCurrThreadId(
        uuidv1()
      );


      // ==============================
      // REDIRECT TO CHAT
      // ==============================

      navigate("/");


    } catch (err) {

      console.error(
        "Login Error:",
        err
      );

      setError(
        err.message
      );

    } finally {

      setLoading(false);

    }
  };


  // ==============================
  // UI
  // ==============================

  return (
    <div className="loginPage">

      <div className="loginContainer">


        {/* HEADER */}

        <div className="loginLogo">

          <h1>
            SigmaGPT
          </h1>

          <p>
            Welcome back. Log in to access
            your saved conversations.
          </p>

        </div>


        {/* LOGIN FORM */}

        <form
          className="loginForm"
          onSubmit={handleLogin}
        >

          <h2>
            Log in
          </h2>


          {/* ERROR */}

          {error && (

            <div className="loginError">

              {error}

            </div>

          )}


          {/* EMAIL */}

          <div className="loginInputGroup">

            <label>
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />

          </div>


          {/* PASSWORD */}

          <div className="loginInputGroup">

            <label>
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />

          </div>


          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="loginButton"
            disabled={loading}
          >

            {loading
              ? "Logging in..."
              : "Log in"}

          </button>


          {/* SIGNUP LINK */}

          <p className="signupText">

            Don't have an account?{" "}

            <span
              onClick={() =>
                navigate("/signup")
              }
            >

              Sign up

            </span>

          </p>

        </form>

      </div>

    </div>
  );
}