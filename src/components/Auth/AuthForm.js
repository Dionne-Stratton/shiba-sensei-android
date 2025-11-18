import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import axiosWithAuth from "./axiosWithAuth";
import { useNavigation } from "@react-navigation/native";
import * as yup from "yup";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AuthForm({ setAuth, lesson1, authType = "login" }) {
  const navigation = useNavigation();
  const [errorMessage, setErrorMessage] = useState("");

  let useURL = "";
  if (authType === "register") {
    useURL = "auth/register";
  } else if (authType === "login") {
    useURL = "auth/login";
  }

  const registerFormState = {
    email: "",
    password: "",
    user_vocab: [],
    available_lesson: 1,
    user_lessons: [],
  };

  const loginFormState = {
    email: "",
    password: "",
  };

  const initialFormState =
    authType === "register" ? registerFormState : loginFormState;
  const [form, setForm] = useState(initialFormState);

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [ableToSubmit, setAbleToSubmit] = useState(false);

  const formSchema = yup.object().shape({
    email: yup.string().email("must be a valid email address"),
    password: yup.string().min(6, "must be at least 6 characters"),
  });

  const validateChange = (name, value) => {
    yup
      .reach(formSchema, name)
      .validate(value)
      .then(() => {
        setErrors({ ...errors, [name]: "" });
      })
      .catch((error) => {
        setErrors({ ...errors, [name]: error.errors[0] });
      });
  };

  useEffect(() => {
    formSchema.isValid(form).then((isFormValid) => {
      setAbleToSubmit(isFormValid);
    });
    setErrorMessage("");
    //eslint-disable-next-line
  }, [form, authType]);

  const handleChange = (name, value) => {
    validateChange(name, value);
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = async () => {
    setErrorMessage("");
    let formData = { ...form };
    if (authType === "register") {
      let lessonsID = lesson1 ? lesson1.map((word) => word._id) : [];
      formData.user_lessons = lessonsID;
    }
    try {
      const res = await axiosWithAuth.post(useURL, formData);
      console.log(res);
      await AsyncStorage.setItem("token", res.data.token);
      // The AppNavigator will handle loading user data via validateToken
      setAuth(true);
    } catch (err) {
      console.log(err.response?.data?.message);
      setErrorMessage(err.response?.data?.message || "An error occurred");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.form}>
          <Text style={styles.title}>
            {authType === "register" ? "Register" : "Login"}
          </Text>

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={[styles.input, errors.email && styles.inputError]}
            placeholder="Email"
            value={form.email}
            onChangeText={(value) => handleChange("email", value)}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
          {errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={[styles.input, errors.password && styles.inputError]}
            placeholder="Password"
            value={form.password}
            onChangeText={(value) => handleChange("password", value)}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
          />
          {errors.password ? (
            <Text style={styles.error}>{errors.password}</Text>
          ) : null}

          <TouchableOpacity
            style={[styles.button, !ableToSubmit && styles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={!ableToSubmit}
          >
            <Text style={styles.buttonText}>
              {authType === "register" ? "Register" : "Login"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.linkButton}
            onPress={() => navigation.navigate("ForgotPassword")}
          >
            <Text style={styles.linkText}>Forgot Password</Text>
          </TouchableOpacity>
          {authType === "login" && (
            <TouchableOpacity
              style={styles.linkButton}
              onPress={() => navigation.navigate("Register")}
            >
              <Text style={styles.linkText}>Don't have an account? Register</Text>
            </TouchableOpacity>
          )}
          {authType === "register" && (
            <TouchableOpacity
              style={styles.linkButton}
              onPress={() => navigation.navigate("Login")}
            >
              <Text style={styles.linkText}>Already have an account? Login</Text>
            </TouchableOpacity>
          )}

          {errorMessage ? (
            <Text style={styles.errorMessage}>{errorMessage}</Text>
          ) : null}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
  },
  form: {
    width: "100%",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: "#fff",
  },
  inputError: {
    borderColor: "#ff0000",
  },
  error: {
    color: "#ff0000",
    fontSize: 12,
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  linkButton: {
    marginTop: 15,
    alignItems: "center",
  },
  linkText: {
    color: "#007AFF",
    fontSize: 14,
  },
  errorMessage: {
    color: "#ff0000",
    fontSize: 14,
    textAlign: "center",
    marginTop: 10,
  },
});

