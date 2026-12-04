import react,{useContext, useState} from 'react';
import { Text, View, StyleSheet} from 'react-native';
import { AuthContext } from '../../context/AuthContext';

export default function DadosConsumo ({navigation}){
    const { ipmaquina, token } = useContext(AuthContext)
    const {consumo,setConsumo} = useState({})
    const { quantiaRefs, setQuantia} = useState()
    async function listConsumo() {
        try{
            const response = await fetch(`http://${ipmaquina}:3000/consumo`,{
                method:"GET",
                headers:{
                    'Content-Type': 'application/json',
                    authorization: `Bearer ${token}`,
                }
            })
            const data = response.json()
            if(!response.ok){
                Alert.alert("Erro",data.message || "Não foi possivel pegar dados de consumo")
                return 
            }
            Alert.alert(
                'Sucesso',
                data.message || "DADOS PEGOS COM SUCESSO"
            );
            setConsumo(data.consumoTotal._sum)
            setQuantia(data.totalRefs)
            return            
        }catch(error){
            console.log(error)
            Alert.alert('Erro',"Erro para conectar com o servidor")
        }
    }
    return(
        <View style = {styles.tela}>
            <View style = {styles.card1}>
                <Text style = {styles.titulo}>CONSUMO:</Text>
            </View>
            
            <View style = {styles.card2}>
                    <Text style = {styles.texto}>
                        De {quantiaRefs} refeições agendadas nos ultimos 30 dias,
                        cerca de {consumo.sobras / 0.7} refeições não foram consumidas, ou seja, 
                        houve desperdicio de {consumo.sobras}kg de comida nos ultimos 30 dias
                    </Text>
                </View>

        </View>
    );
}  

const styles = StyleSheet.create({  
    
    tela:{flex: 1, backgroundColor: '#F2F2F2' },

    card1:{backgroundColor: '#00D82F', borderRadius: 12, alignItems: 'center'},

    titulo:{color: '', textAlign: 'center', fontSize: 30, fontWeight: 'bold'},

    card2:{backgroundColor: '#D9D9D9', borderRadius: 12, alignItems: 'center'},

    texto:{color:'#000',textAlign: 'center', fontSize: 32, fontWeight:'light'}, 
});