import React, { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import styles from "./styles";

export default function App() {
  const [city, setCity] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [temperature, setTemperature] = useState<number | null>(null);
  const [windSpeed, setWindSpeed] = useState<number | null>(null);

  const getWeather = async () => {
    if (city.trim() === "") {
      setError("Vui lòng nhập tên thành phố.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setTemperature(null);
      setWindSpeed(null);

      // 1) Lấy tọa độ thành phố
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          city
        )}&count=1&language=vi&format=json`
      );
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError("Không tìm thấy thành phố.");
        setLoading(false);
        return;
      }

      const { latitude, longitude } = geoData.results[0];

      // 2) Lấy dữ liệu thời tiết hiện tại
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherData = await weatherRes.json();

      setTemperature(weatherData.current_weather.temperature);
      setWindSpeed(weatherData.current_weather.windspeed);
    } catch (e) {
      setError("Có lỗi xảy ra. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>App Thời Tiết</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập tên thành phố..."
        value={city}
        onChangeText={setCity}
      />

      <Pressable style={styles.button} onPress={getWeather}>
        <Text style={styles.buttonText}>Xem thời tiết</Text>
      </Pressable>

      {/* Loading */}
      {loading && <Text style={styles.loading}>Đang tải…</Text>}

      {/* Error */}
      {error !== "" && <Text style={styles.error}>{error}</Text>}

      {/* Weather Info */}
      {temperature !== null && windSpeed !== null && !loading && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>
            🌡 Nhiệt độ: {temperature}°C
          </Text>
          <Text style={styles.resultText}>
            💨 Tốc độ gió: {windSpeed} km/h
          </Text>
        </View>
      )}
    </View>
  );
}
