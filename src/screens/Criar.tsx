import { View, Image, Pressable, Text, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './CriarStyles';


export default function Criar() {
    return(
        <View style = {styles.container}>
        <Image style={styles.meu} source={require('../../assets/meu.jpg')}></Image>
        </View>
    );
}