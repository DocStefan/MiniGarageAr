import { createContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import type { User } from "firebase/auth";
import { auth } from "../config/firebase.js";
import api from "../config/axios.js";

interface UserProviderProps {
  children: React.ReactNode;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  role: string | null;

}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: UserProviderProps) => {

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {

    onAuthStateChanged(auth, async userData => {

      setLoading(true);
      setRole(null);
      setUser(userData);

      try {

        if (userData) {

          let token = await userData.getIdTokenResult();

          if (!token.claims.role) {

            await api.post("/roles-manager")

            token = await userData.getIdTokenResult(true);

          }

          const userRole = token.claims.role;

          if (userRole !== "admin" && userRole !== "user") {
            throw new Error("Rol de usuario invalido");
          }

          setRole(userRole);
          // console.log(userRole)
          // console.log(token)

          // estos consoles.log son para poder testear con POSTMAN

        }

      } catch (error) {

        console.error("Error de autentificacion", error);

      } finally {

        setLoading(false)

      }


    });

  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, role }}>
      {children}
    </AuthContext.Provider>
  );

};