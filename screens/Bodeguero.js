import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { TextInput } from "react-native/types_generated/index";

export default function Bodeguero() {
  const [codigo, setCodigo] = useState('');
  const [nombre, setNombre] = useState('');
  const [unidad, setUnidad] = useState('');
  const [gramos, setGramos] = useState('');
  const [precio, setPrecio] = useState('');
  const subtotal = parseFloat(precio) * parseInt(unidad || 1);
  const confirmarIngreso = async () => {
    if(!codigo || !nombre || !unidad || !gramos || !precio) {
      Alert.alert('Faltan datos');
      return;
    }
    if (cambio < 0) {
      Alert.alert('El pago es insuficiente');
      return;
    }
    const producto = {
      codigo,
      nombre,
      unidad,
      gramos,
      precio: parseFloat(precio),
    };
    try {
      const response = await fetch('https://mi-api.com.mx/inventario.php?action=productos', {
        method: 'POST',
        headers: {
          'Content-Type' : 'application/json'
        },
        body: JSON.stringify({ productos: {producto}})
      })
      const data = await response.json();
      console.log(data);
      Alert.alert('Venta registrada', `Total: $${subtotal.toFixed(2)}\nCambio: $${cambio.toFixed(2)}`);
      setCodigo('');
      setNombre('');
      setUnidad('');
      setGramos('');
      setPrecio('');
      setPagoCliente('');
    } catch (error) {
      console.error(error);
      Alert.alert('Error al guardar la venta')
    }
  };
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Venta de producto</Text>
      <TextInput
      style={styles.input}
      placeholder='Codigo'
      value={codigo}
      onChangeText={setCodigo}
      />
      <TextInput
      style={styles.input}
      placeholder='Nombre'
      value={nombre}
      onChangeText={setNombre}
      />
      <TextInput
      style={styles.input}
      placeholder='Unidad'
      value={unidad}
      onChangeText={setUnidad}
      />
      <TextInput
      style={styles.input}
      placeholder='Gramos'
      value={gramos}
      onChangeText={setGramos}
      keyboardType='numeric'
      />
      <TextInput
      style={styles.input}
      placeholder='Precio'
      value={precio}
      onChangeText={setPrecio}
      keyboardType='numeric'
      />
      <Text style={styles.total}>Subtotal: ${isNaN(subtotal) ? '0.00' : subtotal.toFixed(2)}</Text>
      <TouchableOpacity style={styles.buttonConfirm} onPress={confirmarIngreso}>
        <Text style={styles.buttonText}>Confirmar ingreso</Text>
      </TouchableOpacity>
            <StatusBar style="auto"/>
        </View>
    );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F8BE00',
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    padding: 8,
    marginVertical: 5,
    borderRadius: 5,
  },
  buttonConfirm: {
    backgroundColor: '#4A00F8',
    padding: 12,
    marginVertical: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
  },
  total: {
    fontWeight: 'bold',
    fontSize: 18,
    marginTop: 10,
  },
});