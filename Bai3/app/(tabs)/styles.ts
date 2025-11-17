import { StyleSheet } from "react-native";
import type { ViewStyle, TextStyle } from "react-native";

type Styles = {
  container: ViewStyle;
  title: TextStyle;
  input: ViewStyle & TextStyle;
  button: ViewStyle;
  buttonText: TextStyle;
  loading: TextStyle;
  error: TextStyle;
  resultBox: ViewStyle;
  resultText: TextStyle;
};

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#888",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 16,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#0066ff",
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
  loading: {
    fontSize: 18,
    textAlign: "center",
    marginTop: 8,
  },
  error: {
    color: "red",
    textAlign: "center",
    marginVertical: 10,
    fontSize: 16,
  },
  resultBox: {
    marginTop: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
  },
  resultText: {
    fontSize: 18,
    marginBottom: 8,
  },
});

export default styles;
