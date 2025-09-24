import { useEffect, useState, createContext, useContext } from "react";
import { useRouter } from "next/navigation"; // ✅ Import useRouter correctly
import { AuthContextType, UserResponse } from "../types";

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [tokenType, setTokenType] = useState<string | null>(null);
  const [user, setUser] = useState<UserResponse | null>(null); 
  const [isLoggingOut, setIsLoggingOut] = useState(false); 
  const router = useRouter(); 

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedTokenType = localStorage.getItem("token_type");
    const savedUser = localStorage.getItem("user");
    const tokenExpiry = localStorage.getItem("token_expiry");

    if (savedToken) setToken(savedToken);
    if (savedTokenType) setTokenType(savedTokenType);
    if (savedUser) setUser(JSON.parse(savedUser));

    // ✅ Check token expiration
    if (tokenExpiry && Date.now() > parseInt(tokenExpiry)) {
      logout(); // Auto logout if expired
    }
  }, []);

  useEffect(() => {
    if (isLoggingOut) {
      router.push("/auth/login"); // ✅ Redirect after logout state change
    }
  }, [isLoggingOut, router]); // ✅ Add `router` as a dependency

  const login = (token: string, tokenType: string, user: UserResponse) => {
    const expiryTime = Date.now() + 3600 * 1000; // Default expiration time of 1 hour

    localStorage.setItem("token", token);
    localStorage.setItem("token_type", tokenType);
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("token_expiry", expiryTime.toString());

    setToken(token);
    setTokenType(tokenType);
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("token_type");
    localStorage.removeItem("user");
    localStorage.removeItem("token_expiry");

    setToken(null);
    setTokenType(null);
    setUser(null);

    setIsLoggingOut(true); // ✅ Trigger redirect via useEffect
  };

  return (
    <AuthContext.Provider value={{ user, token, tokenType, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
