import { loginApi } from "@/services/api";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [hidePassword, setHidePassword] = useState(true);
  const [loading, setLoading] = useState<boolean>(false);


  const handleLogin = async (): Promise<void> => {
    if (!username || !password) {
      Alert.alert("Error", "Username and password required");
      return;
    }

    try {
      setLoading(true);

      const res = await loginApi(username, password);

      Alert.alert("Success", res.data.message);
      router.replace("/calculator"); // calculator

    } catch (err: any) {
      if (err.response?.status === 401) {
      Alert.alert("Login Failed","Invalid username or password");
    } else {
      Alert.alert("Error","Network error");
    }  
  } finally{setLoading(false);}
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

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


  <TouchableOpacity
  style={[styles.button, loading && { opacity: 0.7 }]}
  onPress={handleLogin}
  disabled={loading}>
  {loading ? (
    <ActivityIndicator size="small" color="#fff" />
  ) : (
    <Text style={styles.buttonText}>Login</Text>
  )}
 </TouchableOpacity>

      <Pressable onPress={() => router.push("/register")}>
        <Text style={styles.link}>New user? Register</Text>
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
