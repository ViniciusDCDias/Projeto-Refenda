
import React, { useContext, useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ScrollView,
    ActivityIndicator
} from 'react-native';

import { AuthContext } from '../../context/AuthContext';

export default function RegistroConsumo({ navigation }) {
    const { token, ipmaquina } = useContext(AuthContext);

    const [fabricados, setFabricados] = useState('');
    const [sobras, setSobras] = useState('');
    const [carregando, setCarregando] = useState(false);

    async function registrarConsumo() {
        if (fabricados.trim() === '' || sobras.trim() === '') {
            Alert.alert('Atenção', 'Preencha todos os campos.');
            return;
        }

        const quantidadeFabricada = Number(fabricados);
        const quantidadeSobras = Number(sobras);

        if (
            !Number.isFinite(quantidadeFabricada) ||
            !Number.isFinite(quantidadeSobras) ||
            quantidadeFabricada < 0 ||
            quantidadeSobras < 0
        ) {
            Alert.alert('Erro', 'Informe quantidades válidas.');
            return;
        }

        if (quantidadeSobras > quantidadeFabricada) {
            Alert.alert(
                'Erro',
                'As sobras não podem ser maiores que a quantidade fabricada.'
            );
            return;
        }

        try {
            setCarregando(true);

            const response = await fetch(
                `http://${ipmaquina}:3000/consumo`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        fabricados: quantidadeFabricada,
                        sobras: quantidadeSobras
                    }),
                }
            );

            const resposta = await response.text();

            console.log("URL:", response.url);
            console.log("Status:", response.status);
            console.log("Content-Type:", response.headers.get("content-type"));
            console.log("Resposta:", resposta);

            const data = JSON.parse(resposta);

            if (!response.ok) {
                Alert.alert(
                    'Erro',
                    data.message || 'Não foi possível registrar o consumo.'
                );
                return;
            }

            Alert.alert(
                'Sucesso',
                data.message || 'Consumo registrado com sucesso!',
                [
                    {
                        text: 'OK',
                        onPress: () => navigation.goBack()
                    }
                ]
            );

        } catch (error) {
            console.log('Erro ao registrar consumo:', error);

            Alert.alert(
                'Erro',
                'Não foi possível conectar com o servidor.'
            );

        } finally {
            setCarregando(false);
        }
    }

    return (
        <ScrollView contentContainerStyle={styles.tela}>
            <Text style={styles.titulo}>
                REGISTRO DE CONSUMO
            </Text>

            <Text style={styles.descricao}>
                Informe os dados da refeição produzida hoje.
            </Text>

            <View style={styles.card}>
                <Text style={styles.label}>
                    QUANTIDADE DE REFEIÇÕES FABRICADAS
                </Text>

                <TextInput
                    style={styles.input}
                    value={fabricados}
                    onChangeText={setFabricados}
                    placeholder="Ex: 500"
                    keyboardType="numeric"
                />

                <Text style={styles.label}>
                    QUANTIDADE DE SOBRAS
                </Text>

                <TextInput
                    style={styles.input}
                    value={sobras}
                    onChangeText={setSobras}
                    placeholder="Ex: 35"
                    keyboardType="numeric"
                />

                <View style={styles.resultado}>
                    <Text style={styles.resultadoTitulo}>
                        REFEIÇÕES CONSUMIDAS
                    </Text>

                    <Text style={styles.resultadoNumero}>
                        {fabricados !== '' &&
                        sobras !== '' &&
                        Number.isFinite(Number(fabricados)) &&
                        Number.isFinite(Number(sobras)) &&
                        Number(fabricados) >= Number(sobras) &&
                        Number(sobras) >= 0
                            ? Number(fabricados) - Number(sobras)
                            : '--'}
                    </Text>
                </View>

                <TouchableOpacity
                    style={[
                        styles.botao,
                        carregando && styles.botaoDesativado
                    ]}
                    onPress={registrarConsumo}
                    disabled={carregando}
                >
                    {carregando ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Text style={styles.textoBotao}>
                            REGISTRAR CONSUMO
                        </Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.botaoVoltar}
                    onPress={() => navigation.goBack()}
                    disabled={carregando}
                >
                    <Text style={styles.textoBotao}>
                        VOLTAR
                    </Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    tela: {
        flexGrow: 1,
        backgroundColor: '#F2F2F2',
        padding: 20,
    },

    titulo: {
        fontSize: 23,
        fontWeight: 'bold',
        color: '#1976D2',
        textAlign: 'center',
        marginTop: 20,
        marginBottom: 10,
    },

    descricao: {
        fontSize: 15,
        color: '#555',
        textAlign: 'center',
        marginBottom: 25,
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 20,
        elevation: 3,
    },

    label: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
        marginTop: 15,
    },

    input: {
        backgroundColor: '#F2F2F2',
        borderWidth: 1,
        borderColor: '#CCCCCC',
        borderRadius: 8,
        padding: 14,
        fontSize: 17,
    },

    resultado: {
        backgroundColor: '#E8F5E9',
        borderRadius: 8,
        padding: 18,
        alignItems: 'center',
        marginTop: 25,
    },

    resultadoTitulo: {
        color: '#2E7D32',
        fontSize: 14,
        fontWeight: 'bold',
    },

    resultadoNumero: {
        color: '#2E7D32',
        fontSize: 32,
        fontWeight: 'bold',
        marginTop: 8,
    },

    botao: {
        backgroundColor: '#1976D2',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 25,
    },

    botaoDesativado: {
        opacity: 0.6,
    },

    botaoVoltar: {
        backgroundColor: '#777777',
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 12,
    },

    textoBotao: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: 'bold',
    },
});
