import { View, ScrollView, ImageBackground } from "react-native";
import { Text, Button } from "react-native-paper";
import { router } from "expo-router";

export default function PantallaPrincipal() {
  return (
    <ScrollView style={{ flex: 1 }}>
      <ImageBackground
        source={require("../image/img1..jpeg")} // 👈 Verifica que la ruta de la imagen sea correcta
        style={{
          width: "100%",
          height: 689,
          justifyContent: "center",
          alignItems: "center",
        }}
        resizeMode="cover"
      >
        <View style={{ alignItems: "center", marginTop: 40, paddingHorizontal: 20 }}>
          
          {/* Título */}
          <Text
          variant="displayLarge"
            style={{
              fontSize: 35,
              fontWeight: "bold",
              color: "#1C3A13", // verde oscuro (como en imagen 2)
              textAlign: "center",
              marginBottom: 12,
              
              
            }}
          >
            Raíces del Chocó
          </Text>

          {/* Subtítulo */}
          <Text
            style={{
              color: "#4E3620", // marrón oscuro (como imagen 2)
              fontSize: 18,
              textAlign: "center",
              marginBottom: 30,
            }}
          >
            Sabiduría ancestral en la palma de tu mano
          </Text>

          {/* Botón */}
          <Button
            mode="contained"
            onPress={() => router.push("home")}
            style={{
              backgroundColor: "#1C3A13", // mismo verde oscuro
              width: "70%",
              borderRadius: 12,
              paddingVertical: 8,
              marginTop: 100,
            }}
            labelStyle={{
              fontSize: 18,
              color: "#fff", // texto blanco
            }}
          >
            Comenzar
          </Button>
        </View>
      </ImageBackground>
    </ScrollView>
  );
}
