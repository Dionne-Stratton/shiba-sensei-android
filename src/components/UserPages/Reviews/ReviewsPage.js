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
  SafeAreaView,
} from "react-native";
import {
  useNavigation,
  useRoute,
  CommonActions,
  useFocusEffect,
} from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axiosWithAuth from "../../Auth/axiosWithAuth";
import {
  nextArrow,
  regexEnglishPattern,
  regexKanaPattern,
  kanaConvertingTable,
} from "./ReviewsDataSets";
import {
  randomizeArray,
  nextWord,
  checkLanguageMatch,
  checkAnswer,
  splitReviews,
  checkPair,
} from "./ReviewsFunctions";

export default function Reviews(props) {
  const {
    user,
    setUser,
    vocab,
    availableReviews,
    getAvailableReviews,
    combineArrays,
  } = props;
  const navigation = useNavigation();
  const [rankVocab, setRankVocab] = useState(0);
  const [userVocab, setUserVocab] = useState([]);
  const [currentWord, setCurrentWord] = useState({});
  const [removedWord, setRemovedWord] = useState({});
  const [message, setMessage] = useState("");
  const [matched, setMatched] = useState(false);
  const [correctMeaning, setCorrectMeaning] = useState([]);
  const [correctReading, setCorrectReading] = useState([]);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [answer, setAnswer] = useState("");
  const [questionType, setQuestionType] = useState("");
  const [withKana, setWithKana] = useState("true");
  const [withPronunciation, setWithPronunciation] = useState("true");
  const [reviewsLeft, setReviewsLeft] = useState(0);

  useEffect(() => {
    loadSettings();
  }, []);

  // Re-initialize reviews when screen comes into focus and userVocab is empty
  useFocusEffect(
    React.useCallback(() => {
      if (user.user_vocab && vocab.length > 0 && userVocab.length === 0) {
        setMessage("");
        if (availableReviews.length > 0) {
          setReviewsLeft(availableReviews.length);
          let userVocabData = combineArrays(availableReviews, vocab);
          userVocabData = splitReviews(userVocabData);
          randomizeArray(userVocabData);
          console.log("userVocab:", userVocabData);
          setUserVocab(userVocabData);
          if (userVocabData.length > 0) {
            setCurrentWord(userVocabData[0]);
            setQuestionType(userVocabData[0].questionType);
            let correctMeaningArray = userVocabData[0].meaning
              .split(", ")
              .map((word) =>
                word.toLowerCase().replace(regexEnglishPattern, "")
              );
            setCorrectMeaning(correctMeaningArray);
            let correctReadingArray = userVocabData[0].kana
              .split(", ")
              .map((word) => word.replace(regexKanaPattern, ""));
            setCorrectReading(correctReadingArray);
          }
        } else {
          getAvailableReviews();
        }
      }
    }, [user, vocab, availableReviews, userVocab.length])
  );

  useEffect(() => {
    // Update current word when userVocab changes
    if (userVocab.length > 0) {
      setCurrentWord(userVocab[0]);
      setQuestionType(userVocab[0].questionType);
      let correctAnswerArray = userVocab[0].meaning
        .split(", ")
        .map((word) => word.toLowerCase().replace(regexEnglishPattern, ""));
      setCorrectMeaning(correctAnswerArray);
      let correctReadingArray = userVocab[0].kana
        .split(", ")
        .map((word) => word.replace(regexKanaPattern, ""));
      setCorrectReading(correctReadingArray);
    }
    //eslint-disable-next-line
  }, [userVocab, removedWord, message]);

  async function loadSettings() {
    const kana = await AsyncStorage.getItem("withKana");
    const pronunciation = await AsyncStorage.getItem("withPronunciation");
    setWithKana(kana || "true");
    setWithPronunciation(pronunciation || "true");
  }

  function handleChange(value) {
    if (value) {
      value = value.toLowerCase();
    }
    console.log("value:", value);
    if (message) {
      setAnswer(answer);
    }
    if (!message && questionType === "reading" && value) {
      let englishLetters = value.match(regexKanaPattern);
      if (englishLetters) {
        let englishString = englishLetters.join("").trim();
        let index = kanaConvertingTable.findIndex(
          (letter) => letter.romaji === englishString
        );
        console.log("index:", index);
        if (index > -1) {
          value = value.replace(englishString, kanaConvertingTable[index].kana);
        }
        console.log("valueNew:", value);
      }
      setAnswer(value);
    } else {
      setAnswer(value);
    }
  }

  function onCheckAnswer() {
    let messageResult = checkAnswer(
      answer,
      questionType,
      correctReading,
      correctMeaning
    );
    setMessage(messageResult);
    let { rankAdjustment, isMatch } = checkPair(currentWord, messageResult);
    setMatched(isMatch);
    if (rankAdjustment < 1) {
      setRankVocab(-1);
    } else {
      setRankVocab(1);
    }
  }

  function getNextWord() {
    let allVocab = user.user_vocab;
    if (!message) {
      return allVocab;
    }
    setQuestionsAnswered(questionsAnswered + 1);
    setMessage("");
    if (matched) {
      setReviewsLeft(reviewsLeft - 1);
      allVocab = nextWord(allVocab, rankVocab, currentWord);
    }
    let newUserVocab = [...userVocab];
    setRemovedWord(newUserVocab.shift());
    setUserVocab(newUserVocab);
    setAnswer("");
    return allVocab;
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

  function hasUnsavedProgress() {
    return (
      questionsAnswered > 0 ||
      (userVocab.length > 0 && currentWord.questionType)
    );
  }

  function resetReviewState() {
    checkPair(currentWord, "reset");
    setQuestionsAnswered(0);
    setUserVocab([]);
    setCurrentWord({});
    setAnswer("");
    setMessage("");
    setRemovedWord({});
  }

  function cancelReviews() {
    if (hasUnsavedProgress()) {
      Alert.alert(
        "Cancel Review Session?",
        "You have unsaved progress. What would you like to do?",
        [
          {
            text: "Discard & Exit",
            style: "destructive",
            onPress: () => {
              resetReviewState();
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

  async function submitVocab() {
    checkPair(currentWord, "reset");
    console.log("submitVocab");
    if (!currentWord.questionType || (!message && questionsAnswered === 0)) {
      navigateToDashboard();
      return;
    }

    let allVocab = await getNextWord();
    let lessonFiltered = vocab.filter(
      (word) => word.lesson_number === user.available_lesson
    );
    let rankFiltered = lessonFiltered.filter((word) => word.rank > 2);
    let lessonToPut;
    let lessonsToPut;
    if (rankFiltered.length / lessonFiltered.length >= 0.8) {
      lessonToPut = user.available_lesson + 1;
      let newLessonWords = vocab.filter((word) => word.lesson === lessonToPut);
      let newLessonIds = newLessonWords.map((word) => word._id);
      lessonsToPut = [...newLessonIds, ...user.user_lessons];
    } else {
      lessonToPut = user.available_lesson;
      lessonsToPut = user.user_lessons;
    }

    axiosWithAuth
      .put("profile", {
        user_vocab: allVocab,
        user_lessons: lessonsToPut,
        available_lesson: lessonToPut,
      })
      .then((res) => {
        console.log("res:", res.data);
        setUser(res.data);
        resetReviewState();
        navigateToDashboard();
      })
      .catch((err) => {
        console.log(err);
      });
  }

  function handleNext() {
    if (!checkLanguageMatch(answer, questionType)) {
      return;
    }
    if (userVocab.length > 1 && message) {
      getNextWord();
    } else if (userVocab.length > 0 && !message) {
      onCheckAnswer();
    } else {
      submitVocab();
    }
  }

  const inputStyle =
    message === "correct"
      ? styles.inputCorrect
      : message === "incorrect"
      ? styles.inputIncorrect
      : styles.inputNeutral;

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <View style={styles.reviewNav}>
          <Text style={styles.reviewsLeft}>Reviews Left: {reviewsLeft}</Text>
        </View>
        {userVocab.length > 0 ? (
          <ScrollView contentContainerStyle={styles.reviewBox}>
            <View style={styles.reviewHeader}>
              {questionType === "meaning" ? (
                <View style={styles.reviewMeaning}>
                  <Text style={styles.kanji}>{currentWord.kanji}</Text>
                  {withKana === "true" ? (
                    <Text style={styles.kana}>{currentWord.kana}</Text>
                  ) : withKana === "false" && currentWord.kanji === "" ? (
                    <Text style={styles.kana}>{currentWord.kana}</Text>
                  ) : null}
                  {withPronunciation === "true" ? (
                    <Text style={styles.reading}>"{currentWord.reading}"</Text>
                  ) : null}
                </View>
              ) : (
                <View style={styles.reviewReading}>
                  <Text style={styles.meaning}>
                    {currentWord.meaning}
                    {currentWord.gender ? ` (${currentWord.gender[0]})` : ""}
                  </Text>
                </View>
              )}
            </View>
            <View style={styles.inputContainer}>
              <TextInput
                style={[styles.answerInput, inputStyle]}
                placeholder={
                  questionType === "meaning"
                    ? "Enter the meaning"
                    : "Enter the reading"
                }
                value={answer}
                onChangeText={handleChange}
                onSubmitEditing={handleNext}
                autoFocus
              />
              <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                <Text style={styles.nextButtonText}>{nextArrow}</Text>
              </TouchableOpacity>
            </View>
            {message && questionType === "meaning" ? (
              <View style={styles.correctAnswer}>
                <Text style={styles.correctAnswerText}>
                  {currentWord.meaning}
                  {currentWord.gender ? ` (${currentWord.gender[0]})` : ""}
                </Text>
              </View>
            ) : message && questionType === "reading" ? (
              <View style={styles.correctAnswer}>
                {currentWord.kanji && (
                  <Text style={styles.correctAnswerText}>
                    {currentWord.kanji}
                  </Text>
                )}
                <Text style={styles.correctAnswerText}>{currentWord.kana}</Text>
                <Text style={styles.correctAnswerText}>
                  {currentWord.reading}
                </Text>
              </View>
            ) : null}
          </ScrollView>
        ) : (
          <Text style={styles.noReviews}>No Reviews Available</Text>
        )}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.finishButton} onPress={submitVocab}>
            <Text style={styles.finishButtonText}>Finish</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelButton} onPress={cancelReviews}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  keyboardView: {
    flex: 1,
  },
  reviewNav: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  reviewsLeft: {
    fontSize: 16,
    fontWeight: "500",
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
  reviewBox: {
    padding: 20,
  },
  reviewHeader: {
    marginBottom: 30,
    alignItems: "center",
  },
  reviewMeaning: {
    alignItems: "center",
  },
  reviewReading: {
    alignItems: "center",
  },
  kanji: {
    fontSize: 48,
    fontWeight: "bold",
    marginBottom: 10,
  },
  kana: {
    fontSize: 32,
    marginBottom: 10,
  },
  reading: {
    fontSize: 24,
    fontStyle: "italic",
    marginBottom: 10,
  },
  meaning: {
    fontSize: 32,
    fontWeight: "500",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  answerInput: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 8,
    padding: 15,
    fontSize: 18,
    marginRight: 10,
    backgroundColor: "#fff",
  },
  inputNeutral: {
    borderColor: "#ddd",
  },
  inputCorrect: {
    borderColor: "#34C759",
  },
  inputIncorrect: {
    borderColor: "#FF3B30",
  },
  nextButton: {
    width: 50,
    height: 50,
    backgroundColor: "#007AFF",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  nextButtonText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  correctAnswer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#e8f5e9",
    borderRadius: 8,
    alignItems: "center",
  },
  correctAnswerText: {
    fontSize: 20,
    marginBottom: 5,
  },
  noReviews: {
    fontSize: 18,
    textAlign: "center",
    marginTop: 50,
  },
});
