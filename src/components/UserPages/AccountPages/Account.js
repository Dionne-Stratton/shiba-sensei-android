import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import Profile from "./Profile";
import Settings from "./Settings";
import DangerZone from "./DangerZone";

export default function Account(props) {
  const { user, lesson1, setAuth, setUser } = props;
  return (
    <ScrollView style={styles.container}>
      <Profile user={user} setUser={setUser} />
      <Settings user={user} setUser={setUser} />
      <DangerZone
        user={user}
        lesson1={lesson1}
        setAuth={setAuth}
        setUser={setUser}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
});

