import { registerApi } from "@/services/api";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [hidePassword, setHidePassword] = useState(true);

  const handleRegister = async () => {
    if (!username || !password) {
      Alert.alert("Error", "All fields required");
      return;
    }

    try {
      const res = await registerApi(username, password);
      Alert.alert("Success", res.data.message);
      router.replace("/login");
    } catch (err: any) {
      Alert.alert(
        "Register Failed",
        err.response?.data?.message || "Server error"
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>

      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={styles.input}
      />
      <View style={styles.passwordContainer}>
      <TextInput
    placeholder="Password"
    value={password}
    onChangeText={setPassword}
    secureTextEntry={hidePassword}
    style={styles.passwordInput}
  />

  <Pressable onPress={() => setHidePassword(!hidePassword)}>
    <Ionicons
      name={hidePassword ? "eye-off-outline" : "eye-outline"}
      size={22}
      color="gray"
    />
  </Pressable>
</View>

      <Pressable style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Register</Text>
      </Pressable>
      <Pressable onPress={() => router.push("/login")}>
              <Text style={styles.link}>Existing User? Login</Text>
            </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 28, textAlign: "center", marginBottom: 30 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginBottom: 15,
    borderRadius: 6,
  },
  button: {
    backgroundColor: "#ffa726",
    padding: 15,
    borderRadius: 6,
  },
  buttonText: { textAlign: "center", color: "#fff", fontSize: 18 },
  link: { textAlign: "center", marginTop: 15 },
  passwordContainer: {
  flexDirection: "row",
  alignItems: "center",
  borderWidth: 1,
  borderColor: "#ccc",
  borderRadius: 8,
  paddingHorizontal: 10,
  marginBottom: 12,
},
passwordInput: {
  flex: 1,
  height: 45,
},
});
