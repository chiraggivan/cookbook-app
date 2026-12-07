import { Text, TextInput, Pressable, View } from "react-native";
import { ScreenView } from "@/components/ScreenView";
import { useContext, useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { useColorScheme } from "react-native";
import { Colors } from "@/constants/theme";
import api from "../../axios/api";

export default function LoginScreen() {
  console.log("inside login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  //   const { currentUserId, setCurrentUserId } = useContext(CurrentUserContext);
  //   const {
  //     myRecipes,
  //     recipeDetails,
  //     fetchedOnce,
  //     setMyRecipesCntxt,
  //     setRecipeDetails,
  //     setFetchedOnce,
  //   } = useContext(MyRecipeContext);
  //   const navigate = useNavigate();
  //   const [searchParams] = useSearchParams();
  //   const expired = searchParams.get("expired");
  //   const errorMessage = searchParams.get("errMsg");
  const [successMsg, setSuccessMsg] = useState("");
  //   if (searchParams.get("successMsg") !== successMsg) {
  //     setSuccessMsg(searchParams.get("successMsg"));
  //   }
  const [errMessage, setErrMessage] = useState("");
  const [errGSigninMsg, setErrGSigninMsg] = useState("");
  const [userMsg, setUserMsg] = useState("");
  const [pwdMsg, setPwdMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const isPortrait = useRef(null);
  //   isPortrait.current = window.matchMedia("(orientation: portrait)").matches;
  const [portraitScreen, setPortraitScreen] = useState(null);
  const [landscapeSreen, setLandscapeScreen] = useState(null);

  const [loadMedia, setLoadMedia] = useState(true);

  const [showPassword, setShowPassword] = useState(false);
  const colorScheme = useColorScheme() ?? "light";
  const serverURL = process.env.EXPO_PUBLIC_API_URL;

  const method = "post";
  const url = `${serverURL}/auth/api/login`;
  const body = {
    username: username,
    password: password,
  };

  return (
    <ScreenView className="justify-center items-center px-6">
      <Text>In login screen</Text>
    </ScreenView>
    // <ScreenView className="justify-center items-center px-6">
    //   <View className="w-full items-center  shadow-2xl rounded-2xl p-4">
    //     <Text className="text-text font-extrabold text-7xl tracking-tighter  px-4 py-2">
    //       eatReci
    //     </Text>
    //     <Text className="text-2xl font-bold mb-8 text-text">Sign in</Text>

    //     {/* username */}
    //     <TextInput
    //       placeholder="Username"
    //       className="w-full border border-text placeholder:text-text-secondary text-text rounded-lg p-3 mb-4"
    //     />

    //     {/* password */}
    //     <View className="relative flex-row">
    //       <TextInput
    //         placeholder="Password"
    //         secureTextEntry={!showPassword}
    //         className="w-full border text-text border-text placeholder:text-text-secondary rounded-lg p-3 mb-6"
    //       />
    //       <Pressable
    //         onPress={() => setShowPassword(!showPassword)}
    //         className="absolute right-5 top-3 justify-center"
    //       >
    //         <FontAwesomeIcon
    //           icon={showPassword ? faEyeSlash : faEye}
    //           size={20}
    //           color={Colors[colorScheme].textSecondary}
    //         />
    //       </Pressable>
    //     </View>

    //     {/* forgot password text */}
    //     <View className="w-full">
    //       <Text className="text-right mb-6 text-blue-500">Forgot Password?</Text>
    //     </View>

    //     {/* Login button */}
    //     <Pressable className="w-full bg-green-600 p-3 rounded-lg">
    //       <Text className="text-white text-center font-bold">Login</Text>
    //     </Pressable>
    //   </View>
    // </ScreenView>
  );
}
