import { Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from "react-native";

export default function Ayuda() {
  const handlePress = () => {
    Linking.openURL('https://drive.google.com/drive/folders/1tQ52Yy1NTXgHPUJUAsebQ7iKVb5_HSWV?usp=sharing')
  };
    return (
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Manual de Usuario</Text>
          <Text style={styles.content}>
            En la pantalla de inventario tienes cinco espacios 
donde de acuerdo a lo que dice vas a meter, como el nombre, 
codigo, precio, etc... 
        tienes 4 botones que te ayudan, cada nombre es lo que 
hace, con los espacios y los botones vas a poder llevar el 4
inventario
        {"\n\n"}
        Al igual que el inventario, tienes cinco espacios 
donde vas a meter lo que te piden, pero esta vez es para 
registrar las ventas
        en este caso tienes 4 botones donde te ayudaran a 
registrar las ventas
        {"\n\n"}
        Aqui esta el manual de usuario para ayudarte mejor ya 
que en este espacio no podre explicarte todo, aqui es para 
recordar pequeñas cosas:
          </Text>
          <TouchableOpacity onPress={handlePress}>
            <Text style={styles.link}>Aqui esta el manual</Text>
          </TouchableOpacity>
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    container: {
    flexGrow: 1,
    backgroundColor: '#F8BE00',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    },
    title: {
        fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2B2B2B',
    },
    content: {
        fontSize: 16,
        color: '#2B2B2B',
        textAlign: 'justify',
    },
    link: {
        fontSize: 16,
        color: '#0000EE',
        textDecorationLine: 'underline',
        marginTop: 20,
    },
});