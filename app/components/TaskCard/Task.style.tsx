import { StyleSheet } from "react-native";

export default StyleSheet.create({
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
    backgroundColor: "#4B4B4B",
    opacity: 0.7,
  },

  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  square: {
    width: 24,
    height: 24,
    backgroundColor: "#577C48",
    opacity: 0.6,
    borderRadius: 6,
    marginRight: 12,
  },

  squareCompleted: {
    backgroundColor: "#888",
  },

  itemText: {
    maxWidth: "80%",
    fontSize: 18,
    color: "#fff",
    fontWeight: "600",
  },

  itemTextCompleted: {
    textDecorationLine: "line-through",
    color: "#ccc",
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
