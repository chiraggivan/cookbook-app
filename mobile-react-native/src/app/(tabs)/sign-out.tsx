import { View, Button } from "react-native";
import { useAuth } from "@/context/AuthContext";
import { ScreenView } from "@/components/ScreenView";

export default function SignOut() {
  const { logout } = useAuth();

  return (
    <ScreenView className="flex-1 justify-center items-center">
      <Button title="Confirm Sign Out" onPress={logout} />
    </ScreenView>
  );
}
