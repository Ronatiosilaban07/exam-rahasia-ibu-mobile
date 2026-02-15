import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

interface UserData {
  username: string;
}

interface AuthContextType {
  user: UserData | null;
  token: string | null;
  loading: boolean;
  login: (token: string, user: UserData) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserData | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const loadAuth = async () => {
    try {
      const savedToken = await AsyncStorage.getItem("@token");
      const savedUser = await AsyncStorage.getItem("@user");
        console.log('seabv', savedToken);
        
      if (savedToken) setToken(savedToken);
      if (savedUser) setUser(JSON.parse(savedUser));
    } catch (error) {
      console.log("Error load auth data", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadAuth();
  }, []);

  const login = async (
    tokenValue: string,
    userValue: UserData,
  ) => {
    setToken(tokenValue);
    setUser(userValue);

    await AsyncStorage.setItem("@token", tokenValue);
    await AsyncStorage.setItem("@user", JSON.stringify(userValue));
  };



  const logout = async () => {
    setToken(null);
    setUser(null);

    await AsyncStorage.removeItem("@token");
    await AsyncStorage.removeItem("@user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        logout,
      }}
    >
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
