import React, {
  createContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);

  const [token, setToken] = useState(null);

  const [authLoading, setAuthLoading] =
    useState(true);


  // Restore login when browser refreshes
  useEffect(() => {

    const savedToken =
      localStorage.getItem("token");

    const savedUser =
      localStorage.getItem("user");


    if (savedToken && savedUser) {

      setToken(savedToken);

      setUser(
        JSON.parse(savedUser)
      );

    }


    setAuthLoading(false);

  }, []);


  // Login function
  const login = (userData, userToken) => {

    localStorage.setItem(
      "token",
      userToken
    );

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );


    setUser(userData);

    setToken(userToken);

  };


  // Logout function
  const logout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");


    setUser(null);

    setToken(null);

  };


  const value = {

    user,

    token,

    isLoggedIn: !!user && !!token,

    authLoading,

    login,

    logout,

  };


  return (

    <AuthContext.Provider value={value}>

      {children}

    </AuthContext.Provider>

  );

}


export default AuthContext;