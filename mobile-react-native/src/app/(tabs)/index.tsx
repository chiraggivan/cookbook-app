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

  // useEffect(() => {
  //   console.log("inside index.tsx.");
  //   const fetchData = async () => {
  //     try {
  //       setIsLoading(true);
  //       const res = await api[method](url, {
  //         params: {
  //           q: undefined,
  //           page,
  //           limit,
  //         },
  //       });
  //       if (page === 1) {
  //         setData(res?.data?.data);
  //       } else {
  //         setData((prev) => [...prev, ...res?.data?.data]);
  //       }
  //       setHasMore(res?.data?.hasMore ?? false);
  //     } catch (err) {
  //       console.log("error : ", err.response.data);
  //       return;
  //     } finally {
  //       setIsLoading(false);
  //       setImageError(false);
  //     }
  //   };
  //   fetchData();
  // }, []);

  return (
    <ScreenView className="justify-center items-center px-6">
      <Text className="" style={{ color: Colors[colorScheme].text }}>
        {" "}
        Inside index page
      </Text>
    </ScreenView>
  );
}
