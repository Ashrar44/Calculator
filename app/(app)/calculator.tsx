import { router } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Calculator() {
  const [value, setValue] = useState<string>("0");
  const [firstValue, setFirstValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);

  const handleLogout = () => {
  Alert.alert(
    "Logout",
    "Are you sure you want to logout?",
    [
      { text: "Cancel", style: "cancel" },
      {
        text: "Yes",
        style: "destructive",
        onPress: () => {
          router.replace("/login");
        },
      },
    ]
  );
};

  const addNumber = (num: string) => {
    if (value === "0") {
      setValue(num);
    } else {
      setValue(value+num);
    }
  };

  const handleAdd = () => {
   setFirstValue(Number(value));
   setOperator("+");
   setValue("0");
  };

  const handleSubtract = () => {
   setFirstValue(Number(value));
   setOperator("-");
   setValue("0");
  };
  
  const handleMultiplication = () => {
   setFirstValue(Number(value));
   setOperator("*");
   setValue("0"); 
  };
  
  const handleDivide = () => {
   setFirstValue(Number(value));
   setOperator("/");
   setValue("0");
  };
  
  const handlePercentage = () => {
    setValue((Number(value) / 100).toString());
  };

  const handleParentheses = () => {
    if (value.includes("(")) {
      setValue(value.replace("(", ""));
    } else {
      setValue("(" + value);
    }
  };

  const backspace = () => {
  if (value.length === 1) {
    setValue("0");
  } else {
    setValue(value.slice(0, -1));
  }
  };

  const handleEquals = () => {
    if (firstValue === null || operator === null) {
    return;
    }

    let result = 0;

    if (operator === "+") {
    result = firstValue + Number(value);
    }

    if (operator === "-") {
    result = firstValue - Number(value);
    }

    if (operator === "*") {
    result = firstValue * Number(value);
    }
    
    if (operator === "/") {
    result = firstValue / Number(value);
    }

    setValue(result.toString());
    setFirstValue(null);
    setOperator(null);
  };

  const addDecimal = () => {
  if (value.includes(".")) {
    return;
  }
  setValue(value + ".");
  };

  const clearAll = () => {
    setValue("0");
    setFirstValue(null);
    setOperator(null);
  };

    return (
    <SafeAreaView style={styles.container}>
        <View style={styles.topBar}>
  <Pressable onPress={handleLogout}>
    <Text style={styles.logoutText}>Logout</Text>
  </Pressable>
</View>

      <View style={styles.displayContainer}>
        <Text style={styles.display}>{value}</Text>
      </View>

      <View style={styles.buttonsContainer}>
        <View style={styles.row}>
          <Pressable
            style={[styles.button, styles.blueButton]}
            onPress={clearAll}>
            <Text style={styles.buttonText}>C</Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.blueButton]}
            onPress={handleParentheses}>
            <Text style={styles.buttonText}>()</Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.blueButton]}
            onPress={handlePercentage}>
            <Text style={styles.buttonText}>%</Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.blueButton]}
            onPress={handleDivide}>
            <Text style={styles.buttonText}>÷</Text>
          </Pressable>
        </View>

        <View style={styles.row}>
          <Pressable style={styles.button} onPress={() => addNumber("7")}>
            <Text style={styles.buttonText}>7</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => addNumber("8")}>
            <Text style={styles.buttonText}>8</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => addNumber("9")}>
            <Text style={styles.buttonText}>9</Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.blueButton]}
            onPress={handleMultiplication}>
            <Text style={styles.buttonText}>×</Text>
          </Pressable>
        </View>

        <View style={styles.row}>
          <Pressable style={styles.button} onPress={() => addNumber("4")}>
            <Text style={styles.buttonText}>4</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => addNumber("5")}>
            <Text style={styles.buttonText}>5</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => addNumber("6")}>
            <Text style={styles.buttonText}>6</Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.blueButton]}
            onPress={handleSubtract}>
            <Text style={styles.buttonText}>−</Text>
          </Pressable>
        </View>

        <View style={styles.row}>
          <Pressable style={styles.button} onPress={() => addNumber("1")}>
            <Text style={styles.buttonText}>1</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => addNumber("2")}>
            <Text style={styles.buttonText}>2</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => addNumber("3")}>
            <Text style={styles.buttonText}>3</Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.blueButton]}
            onPress={handleAdd}>
            <Text style={styles.buttonText}>+</Text>
          </Pressable>
        </View>

        <View style={styles.row}>
          <Pressable style={styles.button} onPress={addDecimal}>
            <Text style={styles.buttonText}>.</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => addNumber("0")}>
            <Text style={styles.buttonText}>0</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={backspace}>
            <Text style={styles.buttonText}>⌫</Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.blueButton]}
            onPress={handleEquals}>
            <Text style={styles.buttonText}>=</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#1a1a1a",
  },
  displayContainer: {
    flex: 1.2,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    padding: 20,
    backgroundColor: "#2a2a2a",
    borderRadius: 16,
    marginBottom: 10,
  },
  display: {
    fontSize: 48,
    fontWeight: "600",
    color: "#ffffff",
  },
  buttonsContainer: {
    flex: 4,
    justifyContent: "space-between",
  },
  row: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  button: {
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#3a4a5a",
    borderRadius: 50,
    elevation: 3,
  },
  blueButton: {
    backgroundColor: "#efac04",
  },
  buttonText: {
    fontSize: 22,
    fontWeight: "600",
    color: "#ffffff",
  },
  topBar: {
  flexDirection: "row",
  justifyContent: "flex-end",
  paddingHorizontal: 12,
  paddingTop: 4,
},

logoutText: {
  color: "#ef4444",
  fontSize: 16,
  fontWeight: "600",
},
});