// import "../../global.css";
import {
  Text,
  TextInput,
  Pressable,
  View,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Button,
} from "react-native";
import { ScreenView } from "@/components/ScreenView";
import { useContext, useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";
import { useColorScheme } from "react-native";
import { Colors } from "@/constants/theme";
import api from "../../axios/api";
import { ScreenText } from "@/components/ScreenText";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth } from "@/context/AuthContext";
import { router } from "expo-router";
import axios from "axios";
import { SafeAreaView } from "@/components/SafeAreaView";

export default function LoginScreen() {
  const { login, authMessage, setAuthMessage } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [successMsg, setSuccessMsg] = useState("");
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

  // show google button
  const showGoogleOption = false;

  // -------------------------- submit button -----------------------------
  const submit = async () => {
    // check values of username and password
    if (!username || !password) {
      if (!username) {
        setUserMsg("Username required");
      }
      if (!password) {
        setPwdMsg("Password required");
      }
      // console.log("username msg :", userMsg, "password msg:", pwdMsg);
      return;
    }

    try {
      setIsLoading(true);
      const res = await axios[method](url, body);
      // console.log("login submit res is :", res);
      // if (res?.data?.message === "unverified") {
      //   navigate(`/re-verify-email`, {
      //     state: { email: res?.data?.email },
      //   });
      //   return;
      // }
      await login(res.data.token, res.data.user);
      router.replace("/");
    } catch (error: any) {
      console.log("error :", error);
      setErrMessage(error?.response?.data?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  console.log("platform is : ", Platform.OS);

  return (
    <ScreenView className="px-6">
      {/* <SafeAreaView className="flex-1 justify-center items-center"> */}
      <KeyboardAvoidingView
        className="flex-1"
        // behavior={Platform.OS === "ios" ? "padding" : "padding"}
      >
        <ScrollView
          // className="flex-1"
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
          }}
          keyboardShouldPersistTaps="always"
          showsVerticalScrollIndicator={false}
        >
          <View className="w-full items-center  shadow-2xl rounded-2xl p-4">
            {/* Logo OR app name */}
            <Text
              style={{ color: Colors[colorScheme].text }}
              className="font-extrabold text-7xl tracking-tighter  px-4 py-2"
            >
              eatReci
            </Text>

            {/* text 'sign in' */}
            <Text
              style={{ color: Colors[colorScheme].textSecondary }}
              className="text-2xl font-bold mb-8"
            >
              Sign in
            </Text>

            {/* username */}
            <TextInput
              onChangeText={(text) => {
                setUsername(text);
                setUserMsg("");
                setAuthMessage(null);
              }}
              placeholder="Username"
              className="w-full border border-text placeholder:text-text-secondary text-text rounded-lg p-3"
              style={{ borderColor: Colors[colorScheme].text, color: Colors[colorScheme].text }}
            />

            {/* errMsg for username */}
            {userMsg && <Text className="w-full pl-2 text-start text-red-500">{userMsg}</Text>}

            {/* password */}
            <View className="relative flex-row">
              <TextInput
                onChangeText={(text) => {
                  setPassword(text);
                  setPwdMsg("");
                }}
                placeholder="Password"
                secureTextEntry={!showPassword}
                className="w-full border text-text border-text placeholder:text-text-secondary rounded-lg p-3 mt-4"
                style={{ borderColor: Colors[colorScheme].text, color: Colors[colorScheme].text }}
              />
              <Pressable
                onPress={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1 justify-center mt-6"
              >
                <FontAwesomeIcon
                  icon={showPassword ? faEyeSlash : faEye}
                  size={20}
                  color={Colors[colorScheme].textSecondary}
                />
              </Pressable>
            </View>

            {/* errMsg for password  */}
            {pwdMsg && <Text className="w-full pl-2 text-start text-red-500">{pwdMsg}</Text>}

            {/* forgot password text */}
            <View className="w-full">
              <Text className="text-right text-blue-600 mt-2">Forgot Password?</Text>
            </View>

            {/* Generic errMsg */}
            {errMessage && (
              <Text className="w-full pl-2 text-start text-red-500 pt-1">{errMessage}</Text>
            )}

            {/* bckend middleware error message via AuthContext */}
            {authMessage && (
              <Text className="w-full pl-2 text-start text-red-500 pt-1">{authMessage}</Text>
            )}

            {/* Login button */}
            <Pressable onPress={() => submit()} className="w-full bg-green-600 p-3 rounded-lg mt-4">
              <Text className="text-white text-center font-bold">Login</Text>
            </Pressable>

            {/* show google sign in option */}
            {showGoogleOption && (
              <>
                {/* OR Separator */}
                <View className="flex-row items-center mt-2">
                  <View className="flex-1 border-t border-gray-300" />
                  <Text className="mx-4 text-gray-500 text-sm font-medium">OR</Text>
                  <View className="flex-1 border-t border-gray-300" />
                </View>

                {/* Google sign in button */}
                <Pressable
                  className="w-full flex-row items-center justify-center gap-3 border border-gray-300 py-3 mt-1 rounded-lg"
                  // onPress={googleSignin}
                >
                  <FontAwesomeIcon icon={faGoogle} size={20} color="#4285F4" />

                  <Text className="font-medium text-gray-700">Sign in with Google</Text>
                </Pressable>
              </>
            )}

            {/* OR Separator */}
            <View className="flex-row items-center mt-2">
              <View className="flex-1 border-t border-gray-300" />
              <Text className="mx-4 text-gray-500 text-sm font-medium">OR</Text>
              <View className="flex-1 border-t border-gray-300" />
            </View>

            {/* Register as new user text */}
            <View className="w-full">
              <Text className="text-left mt-1" style={{ color: Colors[colorScheme].text }}>
                To create an account, <Text className="text-blue-600">click here</Text>
              </Text>
            </View>

            {/* rough */}
            {/* <Button title="test" /> */}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      {/* </SafeAreaView> */}
    </ScreenView>
  );
}
