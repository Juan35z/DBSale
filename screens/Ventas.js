import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";

export default function Ventas() {
    return(
        <View style={styles.container}>
            <Text>Bienvenido</Text>
            <StatusBar style="auto"/>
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