import React from "react";
import { View, Text, StyleSheet, Image, Button } from "react-native";
import { LinkButton } from "../../components/LinkButton/LinkButton";
import { styles } from './HomeStyle'

import profileImg from '../../../assets/profile.jpg'
import github from '../../../assets/icons/github.png'
import linkedin from '../../../assets/icons/linkedin.png'


export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.shadowBox}>
        <Image
          source={profileImg}
          style={styles.profileImage}
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={[styles.text, styles.textLeft]}>Hi, I'm</Text>
        <Text style={styles.title}>Rodrigo Lima</Text>
        <Text style={styles.text}>Mobile and Front-End Developer</Text>
      </View>
      <View style={styles.buttonContainer}>
        <LinkButton title={'Linkedin'} imgSrc={linkedin} link='https://www.linkedin.com/in/rodrigojlf'/>
        <LinkButton title={'GitHub'} imgSrc={github} link='https://github.com/rodrigojlf'/>
      </View>
    </View>
  );
}

