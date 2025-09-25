import React from "react";
import {View, Text, Image, Button, Linking, StyleSheet, ScrollView } from "react-native";

export default function App() {
  const student = {
    name: "Kevin Andres Miranda Chacon",
    bio: "Mi nombre es Kevin Miranda, soy estudiante de Ingeniería Informática, una carrera que me motiva a seguir aprendiendo sobre tecnología y desarrollo digital. Tengo conocimientos en inglés lo que me facilita el acceso a recursos académicos y profesionales. Entre mis intereses destacan los videojuegos, que despiertan en mí curiosidad por la innovación tecnológica, y las danzas, una pasión que me ha permitido expresarme artísticamente, adquirir disciplina y fortalecer el trabajo en equipo.",
    photo: require("./assets/Foto.jpeg"),
    song: [
      {title: "Cancion favorita 1", url: "https://www.youtube.com/watch?v=NiziyCzQY-M" },
      {title: "Cancion favorita 2", url: "https://www.youtube.com/watch?v=6bBMPgapnwc" },
    ],
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={student.photo} style={styles.photo} />
      <Text style={styles.title}>{student.name}</Text>
      <Text style={styles.bio}>{student.bio}</Text>

      {student.song.map((song, index) => (
       <Button
        key={index}
        title={`Reproducir mi ${song.title}`}
        onPress={() => Linking.openURL(song.url)}
      />
     ))}
   </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#2FDEC1",
  },
  photo: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  bio: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },
});