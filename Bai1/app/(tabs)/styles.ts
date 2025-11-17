import { StyleSheet } from "react-native";
import type { ViewStyle, TextStyle } from "react-native";

type Styles = {
  container: ViewStyle;
  label: TextStyle;
  input: ViewStyle & TextStyle;
  output: TextStyle;
};

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "flex-start",
    backgroundColor: "#fff",
  },
  label: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    marginBottom: 16,
  },
  output: {
    fontSize: 18,
  },
});

export default styles;
