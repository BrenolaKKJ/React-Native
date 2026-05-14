import React from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity
} from "react-native";

export default function Perfil() {
  return (
    <View
      style={{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        padding:20
      }}
    >

      <Image
        source={{
          uri:"https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
        }}
        style={{
          width:120,
          height:120,
          borderRadius:60
        }}
      />

      <Text
        style={{
          fontSize:24,
          fontWeight:"bold",
          color:"white", // texto branco
          marginTop:10
        }}
      >
        Meu Perfil
      </Text>

      <TextInput
        placeholder="Digite seu nome"
        placeholderTextColor="gray"
        style={{
          width:"80%",
          borderWidth:1,
          padding:10,
          marginTop:20,
          borderRadius:10,
          color:"white", // texto digitado branco
          borderColor:"white"
        }}
      />

      <TextInput
        placeholder="Digite seu email"
        placeholderTextColor="gray"
        style={{
          width:"80%",
          borderWidth:1,
          padding:10,
          marginTop:10,
          borderRadius:10,
          color:"white",
          borderColor:"white"
        }}
      />

      <TouchableOpacity
        style={{
          backgroundColor:"blue",
          padding:15,
          marginTop:20,
          borderRadius:10
        }}
      >
        <Text style={{color:"white"}}>
          Salvar
        </Text>
      </TouchableOpacity>

    </View>
  );
}