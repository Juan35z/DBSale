import { StatusBar } from "expo-status-bar";
import { Alert, StyleSheet, Text, View, TextInput, TouchableOpacity } from "react-native";
export default function Trabajador() {
    return(
        <View style={styles.container}>
            <Text>Bienvenido</Text>
            <StatusBar style="auto" />
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: '#F8BE00',
    alignItems: 'center',
    justifyContent: 'center',
  },
});