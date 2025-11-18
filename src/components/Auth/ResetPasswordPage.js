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
import { useNavigation, useRoute } from "@react-navigation/native";
import * as yup from "yup";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ResetPasswordPage() {
  const navigation = useNavigation();
  const route = useRoute();
  const [errorMessage, setErrorMessage] = useState("");
  const token = route.params?.token || "";

  const initialFormState = {
    email: "",
    password: "",
    pin: "",
  };

  const [form, setForm] = useState(initialFormState);

  const [errors, setErrors] = useState({
    email: "",
    password: "",
    pin: "",
  });

  const [ableToSubmit, setAbleToSubmit] = useState(false);

  const formSchema = yup.object().shape({
    email: yup.string().email("must be a valid email address"),
    password: yup.string().min(6, "must be at least 6 characters"),
    pin: yup.string().min(4, "must be at least 4 characters"),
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
    if (token) {
      AsyncStorage.setItem("token", token);
    }
    formSchema.isValid(form).then((isFormValid) => {
      setAbleToSubmit(isFormValid);
    });
    setErrorMessage("");
    //eslint-disable-next-line
  }, [form]);

  const handleChange = (name, value) => {
    validateChange(name, value);
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = () => {
    setErrorMessage("");
    axiosWithAuth
      .put("auth/password-reset", form)
      .then((res) => {
        console.log(res);
        Alert.alert("Success", "Password Reset");
        navigation.navigate("Login");
      })
      .catch((err) => {
        console.log(err.response?.data?.message);
        setErrorMessage(err.response?.data?.message || "An error occurred");
      });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.form}>
          <Text style={styles.title}>Reset Password</Text>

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

          <Text style={styles.label}>New Password</Text>
          <TextInput
            style={[styles.input, errors.password && styles.inputError]}
            placeholder="New Password"
            value={form.password}
            onChangeText={(value) => handleChange("password", value)}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
          />
          {errors.password ? (
            <Text style={styles.error}>{errors.password}</Text>
          ) : null}

          <Text style={styles.label}>Pin</Text>
          <TextInput
            style={[styles.input, errors.pin && styles.inputError]}
            placeholder="Pin"
            value={form.pin}
            onChangeText={(value) => handleChange("pin", value)}
            keyboardType="numeric"
            autoCapitalize="none"
            autoCorrect={false}
          />
          {errors.pin ? <Text style={styles.error}>{errors.pin}</Text> : null}

          <TouchableOpacity
            style={[styles.button, !ableToSubmit && styles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={!ableToSubmit}
          >
            <Text style={styles.buttonText}>Submit</Text>
          </TouchableOpacity>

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
  errorMessage: {
    color: "#ff0000",
    fontSize: 14,
    textAlign: "center",
    marginTop: 10,
  },
});

