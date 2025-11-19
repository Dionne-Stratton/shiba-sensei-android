import React, { useState, useEffect } from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import AuthNavigator from "./AuthNavigator";
import MainNavigator from "./MainNavigator";
import axiosWithAuth from "../components/Auth/axiosWithAuth";

const Stack = createStackNavigator();

export default function AppNavigator() {
  const [auth, setAuth] = useState(false);
  const [user, setUser] = useState({});
  const [vocab, setVocab] = useState([]);
  const [lesson1, setLesson1] = useState([]);
  const [selectedLesson, setSelectedLesson] = useState("Select");
  const [availableReviews, setAvailableReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initializeApp();
  }, []);

  useEffect(() => {
    if (auth && !user.email) {
      // When auth becomes true, validate token and load user data
      validateToken();
    }
  }, [auth]);

  useEffect(() => {
    if (auth && user.user_vocab) {
      getAvailableReviews();
    }
  }, [user.user_vocab, auth]);

  async function initializeApp() {
    try {
      const token = await AsyncStorage.getItem("token");
      if (token) {
        await validateToken();
      } else {
        setAuth(false);
        setUser({});
      }
    } catch (error) {
      console.log("Initialization error:", error);
      setAuth(false);
      setUser({});
    } finally {
      setLoading(false);
    }
  }

  async function validateToken() {
    try {
      const token = await AsyncStorage.getItem("token");
      if (token) {
        const res = await axiosWithAuth.get("profile");
        setUser(res.data);
        setAuth(true);
      } else {
        setAuth(false);
        setUser({});
      }
    } catch (err) {
      await AsyncStorage.removeItem("token");
      setAuth(false);
      setUser({});
    }
  }

  function getVocab() {
    axiosWithAuth
      .get("vocab")
      .then((res) => {
        setVocab(res.data);
        let lesson1set = res.data.filter((word) => word.lesson === 1);
        setLesson1(lesson1set);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  function getAvailableReviews() {
    if (!user.user_vocab) return;
    let reviews = user.user_vocab.filter((word) => {
      if (word.next_review === null) {
        return false;
      }
      let today = new Date();
      let nextReview = new Date(word.next_review);
      return nextReview <= today;
    });
    setAvailableReviews(reviews);
  }

  function combineArrays(array1, array2) {
    let combinedArray = [];
    array1.forEach((item1) => {
      array2.forEach((item2) => {
        if (item1._id === item2._id) {
          combinedArray.push({ ...item1, ...item2 });
        }
      });
    });
    return combinedArray;
  }

  // Load vocab on mount
  useEffect(() => {
    getVocab();
  }, []);

  if (loading) {
    return null; // Or a loading screen
  }

  return (
    <SafeAreaView style={styles.container}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {auth ? (
            <Stack.Screen name="Main">
              {() => (
                <MainNavigator
                  route={{
                    params: {
                      user,
                      setUser,
                      vocab,
                      selectedLesson,
                      setSelectedLesson,
                      availableReviews,
                      getAvailableReviews,
                      combineArrays,
                      lesson1,
                      setAuth,
                    },
                  }}
                />
              )}
            </Stack.Screen>
          ) : (
            <Stack.Screen name="Auth">
              {() => (
                <AuthNavigator
                  setAuth={setAuth}
                  lesson1={lesson1}
                />
              )}
            </Stack.Screen>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

