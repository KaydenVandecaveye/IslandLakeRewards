import React, { createContext, useState, ReactNode, useContext } from "react";

// define context
export interface UserData {
    createdAt?: string;
    email?: string;
    points?: number;
    uid: string;
    userNumber: string;
    items: Array<any>;
}

interface UserContextType {
    userData: UserData | null;
    setUserData: (data: UserData) => void;
  }

// create context
const UserContext = createContext<UserContextType>({
    userData: null,
    setUserData: () => {},
});

// provider component (Holds and shares userData)
export const UserProvider = ({ children }: { children: ReactNode }) => {
    const [userData, setUserData] = useState<UserData | null>(null);
  
    return (
      <UserContext.Provider value={{ userData, setUserData }}>
        {children}
      </UserContext.Provider>
    );
};

// for initially setting userData in main 
export function useUser() {
    const context = useContext(UserContext);
    if (!context) {
      throw new Error("useUser must be used within a UserProvider");
    }
    return context;
}

// for "fetching" userData in authenticated components
export function useStrictUser() {
    const { userData, setUserData } = useContext(UserContext);
    if (!userData) {
        throw new Error("useStrictUser requires a logged-in user");
    }
    return { userData, setUserData };
}
  
  

