import React from "react";
import { View, Text, Image, StyleSheet, ScrollView } from "react-native";

export default function PerfilScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
            <Image
        source={require("../assets/fotoo.png")}
        style={styles.profileImage}
      />
        <Text style={styles.name}>Ashly Rizo</Text>
        <Text style={styles.subtitle}>Desarrollador Frontend | Aprrendiz SENA</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sobre mí⭐</Text>
          <Text style={styles.text}>
          Soy estudiante, aprendiz del sena  con interés en el desarrollo de proyectos tecnológicos y sostenibles.
          Me caracterizo por mi responsabilidad, creatividad y compromiso con el trabajo en equipo. Busco aplicar mis 
          conocimientos académicos para aportar soluciones innovadoras dentro del proyecto y fortalecer mis competencias profesionales.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎓 Educación</Text>
           <Text style={styles.text}>📘 Tecnico en Programacion de Software - SENA</Text>
          <Text style={styles.text}>📘 Tecnólogo en Análisis y Desarrollo de Software - SENA</Text>
          <Text style={styles.text}>💡 Formación en React, React Native, JavaScript, y bases de datos.</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚙️ Habilidades</Text>
          <Text style={styles.text}>• React Native</Text>
          <Text style={styles.text}>• JavaScript / TypeScript</Text>
          <Text style={styles.text}>• HTML / CSS</Text>
          <Text style={styles.text}>• Node.js / Express</Text>
          <Text style={styles.text}>• SQL y NoSQL</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📫 Contacto</Text>
          <Text style={styles.text}>📧 rizoashly17@gmail.com</Text>
          <Text style={styles.text}>🌐 https://github.com/AshlyRizo17/</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#b7a7ffff",
    padding: 20,
    alignItems: "center",
  },
  card: {
    backgroundColor: "#9469daff",
    borderRadius: 15,
    padding: 20,
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    alignItems: "center",
  },
  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 15,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1E1E1E",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: "#777",
    marginBottom: 20,
  },
  section: {
    width: "100%",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#d68fecff",
    marginBottom: 5,
  },
  text: {
    fontSize: 15,
    color: "#333",
    lineHeight: 22,
  },
});

