import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useNavigation, CommonActions } from "@react-navigation/native";
import axiosWithAuth from "../Auth/axiosWithAuth";

export default function Lessons(props) {
  const { user, setUser, vocab } = props;
  const navigation = useNavigation();
  const [index, setIndex] = useState(0);
  const [addVocab, setAddVocab] = useState([]);
  const [userLessons, setUserLessons] = useState([]);
  const [moveLessons, setMoveLessons] = useState([]);
  const [currentWord, setCurrentWord] = useState(null);
  const [lessonsViewed, setLessonsViewed] = useState(0);
  let nextArrow = ">";
  let previousArrow = "<";

  useEffect(() => {
    // Initialize lessons if user has lessons and vocab is loaded
    if (user.user_lessons && vocab.length > 0 && userLessons.length === 0) {
      let lessons = vocab.filter((word) =>
        user.user_lessons.includes(word._id)
      );
      setUserLessons(user.user_lessons);
      setMoveLessons(lessons);
      if (lessons.length > 0 && lessons[index]) {
        setCurrentWord(lessons[index]);
      } else {
        setCurrentWord(null);
      }
      return;
    }

    // Update current word when index changes or lessons are available
    if (userLessons.length > 0 && moveLessons.length > 0) {
      if (moveLessons[index]) {
        setCurrentWord(moveLessons[index]);
      } else {
        setCurrentWord(null);
      }
    } else if (userLessons.length === 0 || moveLessons.length === 0) {
      setCurrentWord(null);
    }

    // If user has no lessons at all
    if (!user.user_lessons || user.user_lessons.length === 0) {
      setCurrentWord(null);
    }
    //eslint-disable-next-line
  }, [user, vocab, index]);

  function getNextWord() {
    if (index < lessonsViewed) {
      setIndex(index + 1);
      return;
    }
    setAddVocab([
      ...addVocab,
      {
        _id: currentWord._id,
        rank: 0,
        lesson_number: currentWord.lesson,
        next_review: new Date(),
      },
    ]);
    let newUserLessons = [...userLessons];
    newUserLessons.shift();
    setUserLessons(newUserLessons);
    setIndex(index + 1);
    setLessonsViewed(lessonsViewed + 1);
  }

  function submitVocab() {
    if (!currentWord) {
      try {
        // Navigate to Dashboard tab using CommonActions
        navigation.dispatch(
          CommonActions.navigate({
            name: "Dashboard",
            params: {},
          })
        );
      } catch (error) {
        console.log("Navigation error:", error);
        // Fallback: try getting parent tab navigator
        const tabNavigator = navigation.getParent()?.getParent();
        if (tabNavigator) {
          tabNavigator.navigate("Dashboard");
        }
      }
      return;
    }

    let newVocab = [
      ...addVocab,
      {
        _id: currentWord._id,
        rank: 0,
        lesson_number: currentWord.lesson,
        next_review: new Date(),
      },
    ];
    let newUserLessons = [...userLessons];
    newUserLessons.shift();

    axiosWithAuth
      .put("profile", {
        user_vocab: [...user.user_vocab, ...newVocab],
        user_lessons: newUserLessons,
      })
      .then((res) => {
        console.log("res:", res.data);
        setUser(res.data);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        try {
          // Navigate to Dashboard tab using CommonActions
          navigation.dispatch(
            CommonActions.navigate({
              name: "Dashboard",
              params: {},
            })
          );
        } catch (error) {
          console.log("Navigation error:", error);
          // Fallback: try getting parent tab navigator
          const tabNavigator = navigation.getParent()?.getParent();
          if (tabNavigator) {
            tabNavigator.navigate("Dashboard");
          }
        }
      });
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.dashboardButton} onPress={submitVocab}>
        <Text style={styles.dashboardButtonText}>Dashboard</Text>
      </TouchableOpacity>
      {currentWord ? (
        <View style={styles.lessonBox}>
          {index > 0 ? (
            <TouchableOpacity
              style={styles.arrow}
              onPress={() => setIndex(index - 1)}
            >
              <Text style={styles.arrowText}>{previousArrow}</Text>
            </TouchableOpacity>
          ) : (
            <View style={[styles.arrow, styles.arrowDisabled]}>
              <Text style={styles.arrowText}>{previousArrow}</Text>
            </View>
          )}
          <ScrollView contentContainerStyle={styles.lessonText}>
            <Text style={styles.kanji}>{currentWord.kanji}</Text>
            <Text style={styles.kana}>{currentWord.kana}</Text>
            <Text style={styles.reading}>"{currentWord.reading}"</Text>
            <Text style={styles.meaning}>
              {currentWord.meaning}
              {currentWord.gender ? ` (${currentWord.gender[0]})` : ""}
            </Text>
          </ScrollView>
          <TouchableOpacity
            style={styles.arrow}
            onPress={() =>
              userLessons.length > 1 ? getNextWord() : submitVocab()
            }
          >
            <Text style={styles.arrowText}>{nextArrow}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <Text style={styles.noLessons}>No Lessons Available</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  dashboardButton: {
    padding: 15,
    backgroundColor: "#007AFF",
    margin: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  dashboardButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  lessonBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
  },
  arrow: {
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#007AFF",
    borderRadius: 25,
  },
  arrowDisabled: {
    backgroundColor: "#ccc",
  },
  arrowText: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "bold",
  },
  lessonText: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  kanji: {
    fontSize: 48,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  kana: {
    fontSize: 32,
    marginBottom: 10,
    textAlign: "center",
  },
  reading: {
    fontSize: 24,
    marginBottom: 10,
    textAlign: "center",
    fontStyle: "italic",
  },
  meaning: {
    fontSize: 20,
    textAlign: "center",
  },
  noLessons: {
    fontSize: 18,
    textAlign: "center",
    marginTop: 50,
  },
});
