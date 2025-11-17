import React, { useState } from "react";
import type { JSX } from "react";
import { View, Text, TextInput } from "react-native";
import styles from "./styles"; 

export default function App(): JSX.Element {
  const [text, setText] = useState<string>("");

  const displayText = text.trim().length > 0 ? text : "Chưa có nội dung";

  return (
    <View style={styles.container}>
      <Text style={styles.label}>App hiển thị nội dung nhập</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập nội dung..."
        value={text}
        onChangeText={setText}
      />

      <Text style={styles.output}>{displayText}</Text>
    </View>
  );
}
