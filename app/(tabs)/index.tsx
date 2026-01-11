import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function Home() {
  const [username, setUsername] = useState("");
  const [savedUsername, setSavedUsername] = useState("");

  useEffect(() => {
    loadUsername()
  }, [])

  async function saveUsername(){
    await AsyncStorage.setItem('username', username)
    setSavedUsername(username)
    setUsername('')
  }

  async function loadUsername() {
    const value = await AsyncStorage.getItem('username')
    setSavedUsername(value!.toString())
  }

  async function removeUsername() {
    await AsyncStorage.removeItem('username')
    setSavedUsername('')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.textTitle}>ผู้ใช้งานปัจจุบัน : {savedUsername} </Text>
      <TextInput
        style={styles.input}
        placeholder="ป้อนชื่อผู้ใช้"
        value={username}
        onChangeText={setUsername}
      />
      <Button title="บันทึก" onPress={saveUsername} />
      <Button title='ลบ' onPress={removeUsername} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    width: "80%",
  },
  textTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
});
