import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import styles from "./styles"; 

export default function App() {
  const [count, setCount] = useState<number>(0);

  const handlePress = () => {
    setCount((c) => c + 1); 
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>App Đếm Số Lần Nhấn</Text>
      <Text style={styles.counter}>Bạn đã nhấn: {count} lần</Text>

      <Pressable
        style={styles.button}
        onPress={handlePress}
        android_ripple={{ radius: 200 }}
        accessibilityRole="button"
        accessibilityLabel="Nhấn tôi để tăng bộ đếm"
      >
        <Text style={styles.buttonText}>Nhấn tôi</Text>
      </Pressable>
    </View>
  );
}
