import React from 'react';
import { ImageSourcePropType, View, Image, Text } from 'react-native';
import yellowStar from '../../../assets/icons/star-yellow.png'
import grayStar from '../../../assets/icons/star-gray.png'

import { styles } from './RatingStarsStyle';

type RatingStarsProps = {
  technology: string,
  stars: number
}

export const RatingStars: React.FC<RatingStarsProps> = ({technology, stars}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{technology}</Text>
      <View style={styles.starContainer}>
        {[...Array(5)].map((_, index) => (
          <Image
            key={index}
            source={grayStar}
            style={styles.star}
          />
        ))}
        <View style={styles.yellowStarsContainer}>
          {[...Array(stars)].map((_, index) => (
            <Image
              key={index}
              source={yellowStar}
              style={[styles.star]}
            />
          ))}
        </View>
      </View>
    </View>
  );
}