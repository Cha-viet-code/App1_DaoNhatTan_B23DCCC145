import { StyleSheet } from "react-native";
import type { ViewStyle, TextStyle } from "react-native";

type Styles = {
  container: ViewStyle;
  title: TextStyle;
  input: ViewStyle & TextStyle;
  button: ViewStyle;
  buttonText: TextStyle;
  todoItem: ViewStyle;
  todoText: TextStyle;
  empty: TextStyle;
};

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    textAlign: "center",
    fontWeight: "700",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#0077ff",
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  buttonText: {
    fontSize: 16,
    textAlign: "center",
    color: "#fff",
    fontWeight: "600",
  },
  todoItem: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: "#f1f1f1",
    borderRadius: 8,
    marginBottom: 10,
  },
  todoText: {
    fontSize: 16,
  },
  empty: {
    textAlign: "center",
    fontSize: 16,
    color: "#888",
    marginTop: 20,
  },
});

export default styles;
