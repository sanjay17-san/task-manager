"use client";

import {
  createContext,
  useContext,
  ReactNode,
} from "react";

import {
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getCurrentUser,
  logout,
} from "../lib/auth";

interface User {
  id: number;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isError: boolean;
  refreshUser: () => Promise<void>;
  logoutUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["currentUser"],
    queryFn: getCurrentUser,
    retry: false,
  });

  const refreshUser = async () => {
    await queryClient.invalidateQueries({
      queryKey: ["currentUser"],
    });
  };

  const logoutUser = async () => {
    await logout();

    await queryClient.cancelQueries({
      queryKey: ["tasks"],
    });

    queryClient.removeQueries({
      queryKey: ["tasks"],
    });

    queryClient.setQueryData(["currentUser"], null);
  };

  return (
    <AuthContext.Provider
      value={{
        user: isError ? null : data?.user ?? null,
        isLoading,
        isError,
        refreshUser,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("AuthProvider is missing");
  }

  return context;
}