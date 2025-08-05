import React from "react";
import { View, Text, Image } from "react-native";
import { RatingStars } from "../../components/RatingStars/RatingStars";
import { LinkButton } from "../../components/LinkButton/LinkButton";
import { styles } from './SkillsStyle'
import profileImg from '../../../assets/profile.jpg'
import whatsapp from '../../../assets/icons/whatsapp.png'


export default function SkillsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.shadowBox}>
        <Image
          source={profileImg}
          style={styles.profileImage}
        />
      </View>
      <View style={styles.marginBottom}>
        <RatingStars technology={'HTML'} stars={5}/>
        <RatingStars technology={'CSS'} stars={5}/>
        <RatingStars technology={'Javascript'} stars={4}/>
        <RatingStars technology={'Node.js'} stars={3}/>
        <RatingStars technology={'React Native'} stars={4}/>
        <RatingStars technology={'Swift'} stars={5}/>
      </View>
      <LinkButton 
        title={'Leave a message'} 
        imgSrc={whatsapp} 
        link='https://wa.me/5581992650766?text=Ol%C3%A1%20Rodrigo!%20Vi%20seu%20aplicativo%20de%20portf%C3%B3lio%20e%20resolvi%20entrar%20em%20contato.'
        />
    </View>
  );
}
