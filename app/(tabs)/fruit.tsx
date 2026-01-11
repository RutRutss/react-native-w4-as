import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Fruit() {
  const [fruit, setFruit] = useState("");
  const [allFruit, setAllFruit] = useState<string[]>([]);

  useEffect(() => {
    loadFruit();
  }, []);

  async function addFruit() {
    if (!fruit) return;

    const newFruit = [...allFruit, fruit];
    setAllFruit(newFruit);
    await AsyncStorage.setItem("allFruit", JSON.stringify(newFruit));
    setFruit("");
  }

  async function loadFruit() {
    const data = await AsyncStorage.getItem("allFruit");
    setAllFruit(data ? JSON.parse(data) : []);
  }

  async function clearFruit() {
    await AsyncStorage.removeItem("allFruit");
    setAllFruit([]);
  }

  async function removeFruit(index: number) {
    const newFruit = allFruit.filter((_, i) => i != index)
    setAllFruit(newFruit)
    await AsyncStorage.setItem('allFruit', JSON.stringify(newFruit))
  }

  return (
    <View style={styles.container}>
      <View
        style={{
          width: "80%",
          flexDirection: "row",
          marginTop: 20,
          alignItems: "center",
        }}
      >
        <TextInput style={styles.input} value={fruit} onChangeText={setFruit} />
        <TouchableOpacity
          style={{ backgroundColor: "pink", flex: 1, padding: 10, margin: 5 }}
          onPress={addFruit}
        >
          <Text style={{ textAlign: "center" }}>เพิ่ม</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={clearFruit}>
        <Text style={{ textDecorationLine: "underline", color: "red" }}>
          ล้างค่า
        </Text>
      </TouchableOpacity>

      <FlatList
        data={allFruit}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View
            style={{
              backgroundColor: "skyblue",
              margin: 2,
              padding: 10,
              width: "80%",
              flexDirection: "row",
              gap: 10,
              justifyContent: "space-between",
            }}
          >
            <Text>
              {index} - {item}
            </Text>
            <TouchableOpacity onPress={() => removeFruit(index)}>
              <Text style={{ color: "red" }}>ลบ</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    flex: 3,
  },
  textTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  container: {
    flex: 1,
    alignItems: "center",
    gap: 10,
    backgroundColor: "white",
  },
});
