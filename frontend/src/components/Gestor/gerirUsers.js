import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import { useFonts, ZenDots_400Regular } from '@expo-google-fonts/zen-dots';
import { Inter_400Regular } from '@expo-google-fonts/inter';
import { MaterialIcons } from "@expo/vector-icons";
import { AuthContext } from "../../context/AuthContext";
import * as SplashScreen from 'expo-splash-screen';

export default function GerirUsers({ navigation }) {
  const { token , ipmaquina } = useContext(AuthContext);
  const [usuarios, setUsuarios] = useState([]);
  let [fontsLoaded] = useFonts({
      ZenDots_400Regular,
      Inter_400Regular,
  });
      useEffect(() => {
      if (fontsLoaded) {
      // Esconde a splash screen quando a fonte carregar
      SplashScreen.hideAsync();
      }
  }, [fontsLoaded]);
  async function getUsers() {
    try {
      const response = await fetch(`http://${ipmaquina}:3000/users`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (!response.ok) {
        Alert.alert("Erro", data.message);
        return;
      }
      setUsuarios(data);
    } catch (error) {
      console.log(error);
      Alert.alert(
        "Erro",
        "Não foi possível conectar com o servidor."
      );
    }
  }
  useEffect(() => {
    getUsers();
  }, []);
  async function deleteUser(email) {
    try {
      const response = await fetch(`http://${ipmaquina}:3000/users/${email}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`,
          },
        }
      );
      if (!response.ok) {
        const data = await response.json();
        Alert.alert("Erro", data.message);
        return;
      }
      setUsuarios((usuariosAnteriores) =>
        usuariosAnteriores.filter(
          (usuario) => usuario.email !== email
        )
      );
      return Alert.alert("Sucesso", "Usuário excluído com sucesso!");
    } catch (error) {
      console.log(error);
      Alert.alert(
        "Erro",
        "Não foi possível conectar com o servidor."
      );
    }
  }

  async function redefinePassword(email){
    try{
      const response = await fetch(`http://${ipmaquina}:3000/users/${email}`,
      {
        method:"PUT",
        headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`,
        },
        body:JSON.stringify({
          newSenha:"ETEC@195"
        })
      }
      )
      if(!response.ok){
        const data = response.json()
        return Alert.alert("Erro",data.message)
      }

      return Alert.alert("Sucesso!","Senha Redefinida com sucesso")
    }catch(error){
      console.log(error)
      Alert.alert("Erro","Não foi possivel conectar com o servidor")
    }
  }

  function handleAddUser() {
    navigation.navigate("CreateUser");
  }

  async function handleDelete(email) {
  Alert.alert(
    "Excluir Usuário",
    "Deseja realmente excluir este usuário?",
    [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Excluir",
        style: "destructive",
        onPress: () => deleteUser(email)
      },
    ]
  );
}
  async function handleredefine(email){
    Alert.alert(
      "Redefinir Senha",
      "Deseja realmente redefinir a senha deste usuario?",
      [
        {
          text: "Cancelar",
          style: "cancel"
        },
        {
          text:"Redefinir",
          style: "destructive",
          onPress: () => redefinePassword(email)
        }
      ]
    )
  }

  function renderItem({ item, index }) {
    return (
      <View style={styles.card}>
        <Text style={styles.numero}>{index + 1}º</Text>
        <View style={styles.infoContainer}>
          <View style={styles.topRow}>
            <Text style={styles.nome}>{item.nome_user}</Text>
            <View style={styles.rightSide}>
              <Text style={styles.tipo}>
                {item.tipo_user}
              </Text>
              <TouchableOpacity
                onPress={() => handleDelete(item.email)}
              >
                <MaterialIcons
                  name="delete"
                  size={28}
                  color="#D32F2F"
                />
              </TouchableOpacity>
            </View>
          </View>
          <Text style={styles.email}>
            {item.email}
          </Text>
          <TouchableOpacity
            onPress={() => handleredefine(item.email)}
          >
              <Text>Redefinir Senha</Text>
            </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.addButton}
        onPress={handleAddUser}
      >
        <View style={styles.circle}>
          <Text style={styles.plus}>+</Text>
        </View>
        <Text style={styles.addText}>
          ADICIONAR USUÁRIO
        </Text>
      </TouchableOpacity>
      <FlatList
        data={usuarios}
        keyExtractor={(item, index) =>
          item.id_user
            ? item.id_user.toString()
            : index.toString()
        }
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 15,
    paddingTop: 20,
  },

  addButton: {
    backgroundColor: "#D9D9D9",
    borderRadius: 12,
    height: 100,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 25,
  },

  circle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 3,
    borderColor: "#00D639",
    justifyContent: "center",
    alignItems: "center",
  },

  plus: {
    color: "#00D639",
    fontSize: 24,
    fontWeight: "bold",
  },

  addText: {
    flex: 1,
    textAlign: "center",
    color: "#00D639",
    fontSize: 22,
    fontFamily:'Inter_400Regular'
  },

  card: {
    backgroundColor: "#D9D9D9",
    borderRadius: 12,
    padding: 18,
    marginBottom: 18,
    flexDirection: "row",
  },

  numero: {
    fontSize: 28,
    marginRight: 15,
    alignSelf: "center",
    fontFamily:'Inter_400Regular'
  },

  infoContainer: {
    flex: 1,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  nome: {
    fontSize: 22,
    flex: 1,
    fontFamily:'Inter_400Regular'
  },

  tipo: {
    fontSize: 20,
    fontFamily:'Inter_400Regular'
  },

  email: {
    fontSize: 18,
    textAlign: "center",
    fontFamily:'Inter_400Regular'
  },
  rightSide: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
});