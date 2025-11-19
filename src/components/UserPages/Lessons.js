import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  SafeAreaView,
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

  function navigateToDashboard() {
    try {
      const tabNavigator = navigation.getParent();
      if (tabNavigator) {
        tabNavigator.navigate("Dashboard");
      } else {
        navigation.dispatch(
          CommonActions.navigate({
            name: "Dashboard",
            params: {},
          })
        );
      }
    } catch (error) {
      console.log("Navigation error:", error);
    }
  }

  function submitVocab() {
    if (!currentWord) {
      navigateToDashboard();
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
        resetLessonState();
        navigateToDashboard();
      });
  }

  function hasUnsavedProgress() {
    return addVocab.length > 0 || lessonsViewed > 0;
  }

  function resetLessonState() {
    setAddVocab([]);
    setLessonsViewed(0);
    setIndex(0);
  }

  function cancelLessons() {
    if (hasUnsavedProgress()) {
      Alert.alert(
        "Cancel Lesson Session?",
        "You have unsaved progress. What would you like to do?",
        [
          {
            text: "Discard & Exit",
            style: "destructive",
            onPress: () => {
              resetLessonState();
              navigateToDashboard();
            },
          },
          {
            text: "Cancel",
            style: "cancel",
          },
        ]
      );
    } else {
      navigateToDashboard();
    }
  }

  return (
    <SafeAreaView style={styles.container}>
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
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.finishButton} onPress={submitVocab}>
          <Text style={styles.finishButtonText}>Finish</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cancelButton} onPress={cancelLessons}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  buttonContainer: {
    flexDirection: "row",
    padding: 10,
    paddingBottom: 50,
    justifyContent: "space-between",
  },
  finishButton: {
    flex: 1,
    padding: 15,
    backgroundColor: "#34C759",
    borderRadius: 8,
    alignItems: "center",
    marginRight: 5,
  },
  finishButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  cancelButton: {
    flex: 1,
    padding: 15,
    backgroundColor: "#FF3B30",
    borderRadius: 8,
    alignItems: "center",
    marginLeft: 5,
  },
  cancelButtonText: {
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
