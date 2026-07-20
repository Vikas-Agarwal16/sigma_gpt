import React, {
  useState,
  useContext,
} from "react";

import "./Signup.css";

import { useNavigate } from "react-router-dom";
import { v1 as uuidv1 } from "uuid";

import AuthContext from "../context/AuthContext.jsx";
import MyContext from "../MyContext.jsx";

export default function Signup() {
  const navigate = useNavigate();


  // ==============================
  // AUTH CONTEXT
  // ==============================

  const { login } =
    useContext(AuthContext);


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

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);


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
  // HANDLE SIGNUP
  // ==============================

  const handleSignup = async (e) => {

    e.preventDefault();

    setError("");


    // ==============================
    // VALIDATION
    // ==============================

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {

      setError(
        "Please fill in all fields"
      );

      return;

    }


    if (
      formData.password !==
      formData.confirmPassword
    ) {

      setError(
        "Passwords do not match"
      );

      return;

    }


    if (
      formData.password.length < 6
    ) {

      setError(
        "Password must be at least 6 characters"
      );

      return;

    }


    setLoading(true);


    try {

      // ==============================
      // SIGNUP API
      // ==============================

      const response = await fetch(
        "https://sigmagptbackend.vercel.app/api/auth/signup",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({

            name:
              formData.name,

            email:
              formData.email,

            password:
              formData.password,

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
          "Failed to create account"
        );

      }


      console.log(
        "Signup successful:",
        data
      );


      // ==============================
      // AUTOMATIC LOGIN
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
      // CLEAR FORM
      // ==============================

      setFormData({

        name: "",

        email: "",

        password: "",

        confirmPassword: "",

      });


      // ==============================
      // REDIRECT TO CHAT
      // ==============================

      navigate("/");


    } catch (err) {

      console.error(
        "Signup Error:",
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

    <div className="signupPage">

      <div className="signupContainer">


        {/* HEADER */}

        <div className="signupLogo">

          <h1>
            SigmaGPT
          </h1>

          <p>
            Create your account to save and access
            your conversations.
          </p>

        </div>


        {/* SIGNUP FORM */}

        <form
          className="signupForm"
          onSubmit={handleSignup}
        >

          <h2>
            Create an account
          </h2>


          {/* ERROR */}

          {error && (

            <div className="signupError">

              {error}

            </div>

          )}


          {/* NAME */}

          <div className="inputGroup">

            <label>
              Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
            />

          </div>


          {/* EMAIL */}

          <div className="inputGroup">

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

          <div className="inputGroup">

            <label>
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
            />

          </div>


          {/* CONFIRM PASSWORD */}

          <div className="inputGroup">

            <label>
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={
                formData.confirmPassword
              }
              onChange={handleChange}
            />

          </div>


          {/* SIGNUP BUTTON */}

          <button
            type="submit"
            className="signupButton"
            disabled={loading}
          >

            {loading
              ? "Creating account..."
              : "Create account"}

          </button>


          {/* LOGIN LINK */}

          <p className="loginText">

            Already have an account?{" "}

            <span
              onClick={() =>
                navigate("/login")
              }
            >

              Log in

            </span>

          </p>

        </form>

      </div>

    </div>

  );
}