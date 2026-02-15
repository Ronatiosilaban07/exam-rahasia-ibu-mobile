import { useAuth } from "@/context/Auth";
import { Redirect } from "expo-router";
import "./global.css";

export default function Index() {
  const { token, loading } = useAuth();

  if (loading) return null;
  
  return <Redirect href={token ? '/screen/dashboard' : '/screen/auth/login'} />;
}
