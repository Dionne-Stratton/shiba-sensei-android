import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  FlatList,
} from "react-native";

export default function Vocabulary(props) {
  const { vocab, selectedLesson, setSelectedLesson, user } = props;
  const [vocabLessons, setVocabLessons] = useState([]);
  const [availableLessons, setAvailableLessons] = useState([]);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  useEffect(() => {
    if (vocab.length > 0) {
      const uniqueLessons = [...new Set(vocab.map((item) => item.lesson))].sort(
        (a, b) => a - b
      );
      setAvailableLessons(uniqueLessons);
      
      // Set default to user's current level if not already selected
      if ((!selectedLesson || selectedLesson === "" || selectedLesson === "Select") && user?.available_lesson) {
        const userLevel = user.available_lesson.toString();
        if (uniqueLessons.includes(user.available_lesson)) {
          setSelectedLesson(userLevel);
        }
      }
    }

    if (vocab.length > 0 && selectedLesson !== "" && selectedLesson !== "Select") {
      let filteredVocab = vocab.filter((vocabItem) => {
        return vocabItem.lesson === Number(selectedLesson);
      });
      filteredVocab.sort((a, b) => {
        if (a.lesson !== b.lesson) return a.lesson - b.lesson;
        return a._id.localeCompare(b._id);
      });
      setVocabLessons(filteredVocab);
    } else {
      setVocabLessons([]);
    }
    //eslint-disable-next-line
  }, [vocab, selectedLesson, user]);

  const handleSelectLesson = (lesson) => {
    setSelectedLesson(lesson.toString());
    setDropdownVisible(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Vocabulary</Text>
        {selectedLesson && selectedLesson !== "Select" && (
          <Text style={styles.title}>Set {selectedLesson}</Text>
        )}
      </View>

      <Modal
        visible={dropdownVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setDropdownVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setDropdownVisible(false)}
        >
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={styles.modalItem}
              onPress={() => handleSelectLesson("Select")}
            >
              <Text style={styles.modalItemText}>Select a Set</Text>
            </TouchableOpacity>
            {availableLessons.map((item) => (
              <TouchableOpacity
                key={item}
                style={styles.modalItem}
                onPress={() => handleSelectLesson(item)}
              >
                <Text style={styles.modalItemText}>Level {item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      {vocabLessons.length === 0 ? (
        <Text style={styles.loading}>Loading... Please select a set level.</Text>
      ) : (
        <FlatList
          data={vocabLessons}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <View style={styles.vocabWord}>
              <View style={styles.vocabLeft}>
                <Text style={styles.vocabText}>
                  {item.kanji
                    ? `${item.kanji} / ${item.kana}`
                    : item.kana}
                </Text>
              </View>
              <View style={styles.vocabRight}>
                <Text style={styles.meaning}>
                  {item.meaning}
                  {item.gender ? ` (${item.gender[0]})` : ""}
                </Text>
                <Text style={styles.reading}>"{item.reading}"</Text>
              </View>
            </View>
          )}
          contentContainerStyle={styles.listContent}
        />
      )}
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.selectButton}
          onPress={() => setDropdownVisible(true)}
        >
          <Text style={styles.selectButtonText}>
            {selectedLesson && selectedLesson !== "Select"
              ? `Level ${selectedLesson}`
              : "Select a Set"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
  },
  title: {
    fontSize: 18,
    fontWeight: "500",
    color: "#666",
  },
  buttonContainer: {
    padding: 10,
    paddingBottom: 20,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  selectButton: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 8,
  },
  selectButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  loading: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 50,
  },
  listContent: {
    padding: 10,
  },
  vocabWord: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  vocabLeft: {
    flex: 1,
    marginRight: 10,
  },
  vocabRight: {
    flex: 1,
  },
  vocabText: {
    fontSize: 18,
    fontWeight: "500",
  },
  meaning: {
    fontSize: 16,
    marginBottom: 5,
  },
  reading: {
    fontSize: 14,
    color: "#666",
    fontStyle: "italic",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 10,
    width: "80%",
    maxHeight: "60%",
  },
  modalItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  modalItemText: {
    fontSize: 16,
  },
});

