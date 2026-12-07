import { Text, TextInput, Pressable, View } from "react-native";
import { ScreenView } from "@/components/ScreenView";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { useColorScheme } from "react-native";
import { Colors } from "@/constants/theme";
import api from "../../axios/api";

export default function LoginScreen() {
  const [data, setData] = useState();
  const [page, setPage] = useState(1);
  const limit = 10;
  // const scrollwindowPercent = fetchDataAtScroll;
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [imageError, setImageError] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const colorScheme = useColorScheme() ?? "light";
  const serverURL = process.env.EXPO_PUBLIC_API_URL;

  const method = "get";
  const url = `${serverURL}/recipe/api/all`;

  // ---------------- call all recipes api ------------------------

  useEffect(() => {
    console.log("inside index.tsx.");
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const res = await api[method](url, {
          params: {
            q: undefined,
            page,
            limit,
          },
        });
        if (page === 1) {
          setData(res?.data?.data);
        } else {
          setData((prev) => [...prev, ...res?.data?.data]);
        }
        setHasMore(res?.data?.hasMore ?? false);
      } catch (err) {
        console.log("error : ", err.response.data);
        return;
      } finally {
        setIsLoading(false);
        setImageError(false);
      }
    };
    fetchData();
  }, []);

  return (
    <ScreenView className="justify-center items-center px-6">
      <View className="w-full items-center  shadow-2xl rounded-2xl p-4">
        <Text className="text-text font-extrabold text-7xl tracking-tighter  px-4 py-2">
          eatReci
        </Text>
        <Text className="text-2xl font-bold mb-8 text-text">Sign in</Text>

        {/* username */}
        <TextInput
          placeholder="Username"
          className="w-full border border-text placeholder:text-text-secondary text-text rounded-lg p-3 mb-4"
        />

        {/* password */}
        <View className="relative flex-row">
          <TextInput
            placeholder="Password"
            secureTextEntry={!showPassword}
            className="w-full border text-text border-text placeholder:text-text-secondary rounded-lg p-3 mb-6"
          />
          <Pressable
            onPress={() => setShowPassword(!showPassword)}
            className="absolute right-5 top-3 justify-center"
          >
            <FontAwesomeIcon
              icon={showPassword ? faEyeSlash : faEye}
              size={20}
              color={Colors[colorScheme].textSecondary}
            />
          </Pressable>
        </View>

        {/* forgot password text */}
        <View className="w-full">
          <Text className="text-right mb-6 text-blue-500">Forgot Password?</Text>
        </View>

        {/* Login button */}
        <Pressable className="w-full bg-green-600 p-3 rounded-lg">
          <Text className="text-white text-center font-bold">Login</Text>
        </Pressable>
      </View>
    </ScreenView>
  );
}
