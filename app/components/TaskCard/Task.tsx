import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Task({
  text,
  completed,
}: {
  text: string;
  completed: boolean;
}) {
  return (
    <View style={[styles.item, completed && styles.itemCompleted]}>
      <View style={styles.itemLeft}>
        <View style={[styles.square, completed && styles.squareCompleted]} />
        <Text style={[styles.itemText, completed && styles.itemTextCompleted]}>
          {text}
        </Text>
      </View>

      <View style={[styles.circle, completed && styles.circleCompleted]} />
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#7FB36E",
    padding: 18,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 6,
  },

  itemCompleted: {
    backgroundColor: "#555",
  },

  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },

  square: {
    width: 24,
    height: 24,
    backgroundColor: "#577C48",
    opacity: 0.7,
    borderRadius: 6,
    marginRight: 12,
  },

  squareCompleted: {
    backgroundColor: "#333",
  },

  itemText: {
    maxWidth: "80%",
    fontSize: 18,
    color: "#fff",
    fontWeight: "600",
  },

  itemTextCompleted: {
    textDecorationLine: "line-through",
    color: "#ddd",
  },

  circle: {
    width: 20,
    height: 20,
    borderColor: "#D0FFD0",
    borderWidth: 2,
    borderRadius: 10,
  },

  circleCompleted: {
    borderColor: "#aaa",
  },
});
