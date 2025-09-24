'use client'; 

import { useEffect } from "react";
import { useAuth } from "../../../context/AuthProvider";
import { useRouter } from "next/navigation";
import apiClient from "lib/api";

export default function LogoutPage() {
  const { logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    async function handleLogout() {
      try {
        await apiClient.post('/auth/logout'); // Call logout API
      } catch (error) {
        console.error("Logout API call failed:", error);
      } finally {
        logout(); // Clear token and user data
        router.replace("/auth/login"); // Redirect to login page
      }
    }

    handleLogout();
  }, [logout, router]);

  return <p>Logging out...</p>;
}
