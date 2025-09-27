import React, { useState } from 'react';
import { View, Image, Pressable, Text, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './GalleryStyles';


export default function Gallery() {
    return(
        <View style = {styles.container}>
             <Image style={styles.Vitor} source={require('../../assets/Vitor.jpg')}></Image>
                        
        </View>
    );
}