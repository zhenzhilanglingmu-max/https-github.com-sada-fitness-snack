import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const exercises = [
  "腕立て 10回 スタート",
  "スクワット 10回 スタート",
  "ジャンピングスクワット 10回 スタート"
];

export default function App() {
  const [exercise, setExercise] = useState("");

  const randomExercise = () => {
    const index = Math.floor(Math.random() * exercises.length);
    setExercise(exercises[index]);
  };

  useEffect(() => {
    randomExercise();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>麺スナック・フィットネス</Text>

      <Text style={styles.exercise}>{exercise}</Text>

      <TouchableOpacity style={styles.button} onPress={randomExercise}>
        <Text style={styles.buttonText}>チェンジ</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    color: '#fff',
    fontSize: 22,
    marginBottom: 40,
  },
  exercise: {
    color: '#00ff88',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#00ff88',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
