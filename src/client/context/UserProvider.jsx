// src/contexts/userContext.jsx
import { createContext, useContext, createSignal, onMount } from "solid-js";
import { apiService } from "../services/apiService";

const UserContext = createContext();

export const [score, setScore] = createSignal(0);

const [user, setUser] = createSignal(null);
const [token, setToken] = createSignal(null);
const [isLoading, setIsLoading] = createSignal(true);
const [globalUser, setGlobalUser] = createSignal(null);
const [currentNav, setCurrentNav] = createSignal(null);

export const saveToken = (newToken) => {
  setToken(newToken);
  localStorage.setItem('authToken', newToken);
};

export const trackCurrentNav = (nav) => {
  setCurrentNav(nav);
};

export const clearToken = () => {
  setToken(null);
  localStorage.removeItem('authToken');
};

export function UserProvider(props) {
  // Function to restore session
  const restoreSession = async () => {
    console.log("Attempting to restore session...");
    setIsLoading(true);

    const savedToken = localStorage.getItem("authToken");
    const savedUser = localStorage.getItem("user");

    console.log("Checking localStorage:");
    console.log("- authToken exists:", !!savedToken);
    console.log("- user exists:", !!savedUser);
    console.log("- authToken value:", savedToken ? savedToken.substring(0, 10) + "..." : "null");

    if (savedToken && savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        console.log("Found saved session data:", { token: !!savedToken, user: userData.email });

        // Set the token first so API calls can use it
        setToken(savedToken);
        saveToken(savedToken);

        // Verify the token is still valid by making a request to the server
        try {
          console.log("Verifying token with server...");
          const response = await apiService.getCurrentUser();
          console.log("getCurrentUser response:", response);

          // The API returns { user: {...} }
          const currentUser = response.user;

          // Token is valid, restore the session
          setUser(currentUser);
          setGlobalUser(currentUser);
          console.log("Session restored successfully for user:", currentUser.email);
          setIsLoading(false);
          return { success: true, user: currentUser };
        } catch (apiError) {
          // Token is invalid or expired, clear everything
          console.error("Token validation failed:", apiError);
          localStorage.removeItem("user");
          localStorage.removeItem("authToken");
          localStorage.removeItem("sessionTimestamp");
          clearToken();
          setGlobalUser(null);
          setUser(null);
          setToken(null);
          setIsLoading(false);
          return { success: false, error: "Token validation failed" };
        }
      } catch (parseError) {
        // Invalid user data in localStorage
        console.error("Invalid user data in localStorage:", parseError);
        localStorage.removeItem("user");
        localStorage.removeItem("authToken");
        localStorage.removeItem("sessionTimestamp");
        clearToken();
        setGlobalUser(null);
        setUser(null);
        setToken(null);
        setIsLoading(false);
        return { success: false, error: "Invalid user data" };
      }
    }
    console.log("No saved session found");
    setIsLoading(false);
    return { success: false, error: "No saved session" };
  };

  onMount(() => {
    restoreSession();
  });

  const login = async (username, password) => {
    console.log("login attempt:", username, password);
    try {
      const data = await apiService.login({ email: username, password });
      console.log("Login response:", data);

      setUser(data.user);
      setToken(data.token);
      setGlobalUser(data.user);
      saveToken(data.token);

      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("authToken", data.token);
      localStorage.setItem("sessionTimestamp", Date.now().toString());

      console.log("User logged in and session saved");
      return data;
    } catch (error) {
      console.error("Login error:", error);

      if (error.message === 'Failed to fetch') {
        throw new Error('Cannot connect to server. Please ensure the backend is running.');
      }

      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setGlobalUser(null); // Sync with global store
    clearToken(); // Use global store method
    localStorage.removeItem("user");
    localStorage.removeItem("authToken");
    localStorage.removeItem("sessionTimestamp");

    console.log("User logged out and session cleared");
  };

  return (
    <UserContext.Provider value={{ user, token, login, logout, isLoading }}>
      {props.children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}