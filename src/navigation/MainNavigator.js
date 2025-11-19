import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { Ionicons } from "@expo/vector-icons";
import Dashboard from "../components/UserPages/Dashboard";
import Vocabulary from "../components/UserPages/Vocabulary";
import Lessons from "../components/UserPages/Lessons";
import Reviews from "../components/UserPages/Reviews/ReviewsPage";
import Account from "../components/UserPages/AccountPages/Account";

const Tab = createBottomTabNavigator();
const LessonsStack = createStackNavigator();
const ReviewsStack = createStackNavigator();
const AccountStack = createStackNavigator();

function LessonsStackScreen({ route }) {
  const { user, setUser, vocab } = route.params || {};
  return (
    <LessonsStack.Navigator screenOptions={{ headerShown: false }}>
      <LessonsStack.Screen name="LessonsMain">
        {(props) => (
          <Lessons {...props} user={user} setUser={setUser} vocab={vocab} />
        )}
      </LessonsStack.Screen>
    </LessonsStack.Navigator>
  );
}

function ReviewsStackScreen({ route }) {
  const {
    user,
    setUser,
    vocab,
    availableReviews,
    getAvailableReviews,
    combineArrays,
  } = route.params || {};
  return (
    <ReviewsStack.Navigator screenOptions={{ headerShown: false }}>
      <ReviewsStack.Screen name="ReviewsMain">
        {(props) => (
          <Reviews
            {...props}
            user={user}
            setUser={setUser}
            vocab={vocab}
            availableReviews={availableReviews}
            getAvailableReviews={getAvailableReviews}
            combineArrays={combineArrays}
          />
        )}
      </ReviewsStack.Screen>
    </ReviewsStack.Navigator>
  );
}

function AccountStackScreen({ route }) {
  const { user, setUser, setAuth, lesson1 } = route.params || {};
  return (
    <AccountStack.Navigator screenOptions={{ headerShown: false }}>
      <AccountStack.Screen name="AccountMain">
        {(props) => (
          <Account
            {...props}
            user={user}
            setUser={setUser}
            setAuth={setAuth}
            lesson1={lesson1}
          />
        )}
      </AccountStack.Screen>
    </AccountStack.Navigator>
  );
}

export default function MainNavigator({ route }) {
  const {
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
  } = route.params || {};

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#007AFF",
        tabBarInactiveTintColor: "#8E8E93",
        tabBarStyle: route.name === "Lessons" || route.name === "Reviews" ? { display: "none" } : undefined,
      })}
    >
      <Tab.Screen
        name="Dashboard"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      >
        {(props) => (
          <Dashboard
            {...props}
            user={user}
            availableReviews={availableReviews}
            getAvailableReviews={getAvailableReviews}
          />
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Lessons"
        options={{
          title: "Lessons",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book" size={size} color={color} />
          ),
        }}
      >
        {(props) => (
          <LessonsStackScreen
            {...props}
            route={{
              params: {
                user,
                setUser,
                vocab,
              },
            }}
          />
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Reviews"
        options={{
          title: "Reviews",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="refresh-circle" size={size} color={color} />
          ),
        }}
      >
        {(props) => (
          <ReviewsStackScreen
            {...props}
            route={{
              params: {
                user,
                setUser,
                vocab,
                availableReviews,
                getAvailableReviews,
                combineArrays,
              },
            }}
          />
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Vocabulary"
        options={{
          title: "Vocabulary",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book-open" size={size} color={color} />
          ),
        }}
      >
        {(props) => (
          <Vocabulary
            {...props}
            vocab={vocab}
            selectedLesson={selectedLesson}
            setSelectedLesson={setSelectedLesson}
            user={user}
          />
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Account"
        options={{
          title: "Account",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      >
        {(props) => (
          <AccountStackScreen
            {...props}
            route={{
              params: {
                user,
                setUser,
                setAuth,
                lesson1,
              },
            }}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
