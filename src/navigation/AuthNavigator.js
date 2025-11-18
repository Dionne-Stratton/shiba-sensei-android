import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import AuthForm from "../components/Auth/AuthForm";
import ForgotPasswordPage from "../components/Auth/ForgotPasswordPage";
import ResetPasswordPage from "../components/Auth/ResetPasswordPage";

const Stack = createStackNavigator();

export default function AuthNavigator({ setAuth, lesson1 }) {
  return (
    <Stack.Navigator 
      screenOptions={{ headerShown: false }}
      initialRouteName="Login"
    >
      <Stack.Screen name="Login">
        {(props) => <AuthForm {...props} setAuth={setAuth} lesson1={lesson1} authType="login" />}
      </Stack.Screen>
      <Stack.Screen name="Register">
        {(props) => <AuthForm {...props} setAuth={setAuth} lesson1={lesson1} authType="register" />}
      </Stack.Screen>
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordPage} />
      <Stack.Screen name="ResetPassword" component={ResetPasswordPage} />
    </Stack.Navigator>
  );
}

