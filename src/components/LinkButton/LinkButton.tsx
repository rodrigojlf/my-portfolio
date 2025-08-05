import React from 'react';
import { TouchableOpacity, Text, Image, ImageSourcePropType, Linking, Alert } from 'react-native';
import { styles } from './LinkButtonStyle';


type LinkButtonProps = {
  title: string,
  imgSrc: ImageSourcePropType,
  link: string
}

export const LinkButton: React.FC<LinkButtonProps> = ({title, imgSrc, link}) => {

  const goToLink = async () => {
    const supported = await Linking.canOpenURL(link);
    if (supported) {
      await Linking.openURL(link);
    } else {
      Alert.alert(`Não foi possível abrir o link.`);
    }
  }

  return (
    <TouchableOpacity style={styles.container} onPress={goToLink}>
      <Image source={imgSrc} style={styles.image}></Image>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}