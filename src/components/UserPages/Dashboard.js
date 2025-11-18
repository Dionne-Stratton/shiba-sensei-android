import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const Dashboard = (props) => {
  const { user, availableReviews, getAvailableReviews } = props;
  const navigation = useNavigation();
  const [nextAvailableReview, setNextAvailableReview] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (user.user_vocab) {
      getAvailableReviews();
      if (user.user_vocab.length > 0) {
        getNextReview();
        reviewsProgress();
      }
    }
    //eslint-disable-next-line
  }, [user, nextAvailableReview]);

  function reviewsProgress() {
    let currentLessonVocab = user.user_vocab.filter(
      (word) => word.lesson_number === user.available_lesson
    );
    let totalWords = currentLessonVocab.length;
    let lessonNumber = user.available_lesson;
    let wordsToReview = currentLessonVocab.filter((word) => word.rank > 2);
    wordsToReview = wordsToReview.filter(
      (word) => word.lesson_number === lessonNumber
    ).length;
    let progressValue = wordsToReview / totalWords;
    setProgress(progressValue);
  }

  function getNextReview() {
    if (!user.user_vocab || user.user_vocab.length === 0) return;
    
    let vocab = user.user_vocab;
    let nextReview = vocab[0].next_review;
    for (let i = 1; i < vocab.length; i++) {
      if (vocab[i].next_review < nextReview) {
        nextReview = vocab[i].next_review;
      }
    }
    nextReview = new Date(nextReview).toString();
    nextReview = nextReview.slice(0, 21);
    let currentTime = new Date().toString();
    currentTime = currentTime.slice(0, 21);
    let nextReviewCompare = new Date(nextReview).getTime() / 1000;
    let currentTimeCompare = new Date(currentTime).getTime() / 1000;
    if (nextReviewCompare <= currentTimeCompare) {
      nextReview = "now";
      setNextAvailableReview(nextReview);
      return;
    }
    let hour = nextReview.slice(16, 18);
    let hourInt = parseInt(hour);
    let amPm;
    if (hourInt < 12) {
      amPm = "am";
    }
    if (hourInt >= 12) {
      amPm = "pm";
    }
    if (hourInt > 12) {
      hourInt -= 12;
    }
    if (hourInt === 0) {
      hourInt = 12;
    }
    hour = hourInt.toString();
    nextReview =
      nextReview.slice(3, 10) + ", " + hour + nextReview.slice(18) + amPm;
    setNextAvailableReview(nextReview);
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {user.user_vocab ? (
          <View style={styles.dashboardBox}>
            <View style={styles.lessonsReviewsBox}>
              <TouchableOpacity
                style={styles.lessonsBox}
                onPress={() => {
                  try {
                    navigation.navigate("Lessons");
                  } catch (error) {
                    console.log("Navigation error:", error);
                  }
                }}
              >
                <Text style={styles.boxTitle}>
                  Lessons: {user.user_lessons?.length || 0}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.reviewsBox}
                onPress={() => {
                  try {
                    navigation.navigate("Reviews");
                  } catch (error) {
                    console.log("Navigation error:", error);
                  }
                }}
              >
                <Text style={styles.boxTitle}>
                  Reviews: {availableReviews?.length || 0}
                </Text>
              </TouchableOpacity>
            </View>
            {nextAvailableReview ? (
              <Text style={styles.nextReview}>
                Next available Review: {nextAvailableReview}
              </Text>
            ) : (
              <Text style={styles.nextReview}>Go do some lessons!</Text>
            )}
            <View style={styles.progressBarContainer}>
              <Text style={styles.progressLabel}>Mastery: </Text>
              <View style={styles.progressBar}>
                <View
                  style={[styles.progressDone, { width: `${progress * 100}%` }]}
                />
              </View>
            </View>
          </View>
        ) : (
          <Text style={styles.loading}>Loading...</Text>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    padding: 20,
  },
  dashboardBox: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    marginTop: 20,
  },
  lessonsReviewsBox: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  lessonsBox: {
    backgroundColor: "#007AFF",
    padding: 20,
    borderRadius: 10,
    flex: 1,
    marginRight: 10,
    alignItems: "center",
  },
  reviewsBox: {
    backgroundColor: "#34C759",
    padding: 20,
    borderRadius: 10,
    flex: 1,
    marginLeft: 10,
    alignItems: "center",
  },
  boxTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  nextReview: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
  },
  progressBarContainer: {
    marginTop: 10,
  },
  progressLabel: {
    fontSize: 16,
    marginBottom: 8,
  },
  progressBar: {
    height: 20,
    backgroundColor: "#e0e0e0",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressDone: {
    height: "100%",
    backgroundColor: "#007AFF",
  },
  loading: {
    fontSize: 18,
    textAlign: "center",
    marginTop: 50,
  },
});

export default Dashboard;

