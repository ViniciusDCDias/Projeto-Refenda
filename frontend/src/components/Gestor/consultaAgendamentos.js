
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import {
    Text,
    View,
    StyleSheet,
    TouchableOpacity
} from 'react-native';

export default function ConsultarAgendamentos({ navigation }) {
    const [quantia, setQuantia] = useState(0);

    const { token, ipmaquina } = useContext(AuthContext);

    async function consultarAgendamentos() {
        try {
            const response = await fetch(
                `http://${ipmaquina}:3000/agendamentos/relatorio/dia`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                console.log(data.message);
                return;
            }

            setQuantia(data.quantia);

        } catch (error) {
            console.log("Erro ao consultar agendamentos:", error);
        }
    }

    useEffect(() => {
        if (token) {
            consultarAgendamentos();
        }
    }, [token]);

    return (
        <View style={styles.tela}>

            <View style={styles.card}>
                <Text style={styles.titulo}>
                    REFEIÇÕES AGENDADAS HOJE:
                </Text>

                <Text style={styles.texto}>
                    {quantia} REFEIÇÕES FORAM AGENDADAS HOJE
                </Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.titulo}>
                    REGISTRO DE CONSUMO
                </Text>

                <Text style={styles.texto}>
                    Registre as refeições que foram consumidas.
                </Text>

                <TouchableOpacity
                    style={styles.botao}
                    onPress={() => navigation.navigate('RegistroConsumo')}
                >
                    <Text style={styles.textoBotao}>
                        REGISTRAR CONSUMO
                    </Text>
                </TouchableOpacity>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: '#F2F2F2',
        padding: 20,
        gap: 20,
    },

    card: {
        backgroundColor: '#D9D9D9',
        alignItems: 'center',
        borderRadius: 12,
        padding: 20,
        gap: 15,
    },

    titulo: {
        color: '#1976D2',
        textAlign: 'center',
        fontSize: 22,
        fontWeight: 'bold',
    },

    texto: {
        color: '#000',
        textAlign: 'center',
        fontSize: 20,
        fontWeight: 'bold',
    },

    botao: {
        backgroundColor: '#1976D2',
        paddingVertical: 15,
        paddingHorizontal: 25,
        borderRadius: 10,
        width: '100%',
        alignItems: 'center',
    },

    textoBotao: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
