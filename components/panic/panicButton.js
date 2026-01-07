import React from 'react';
import { StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const PanicButton = ({ onPress, visible }) => {
  if (!visible) {
    return null; // Si el botón no es visible, no se renderiza nada
  }

  return (
    <TouchableOpacity onPress={onPress} style={styles.button}>
      <Image source={require('../../assets/panicFinal.png')} style={styles.image} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    alignContent:'center',
    zIndex:9,
    height: 1,
    bottom: -(height * 0.6),
    left: width * 0.40 ,
  },
  image: {
    width: width * 0.2,
    height: height * 0.1,
  },
});

export default PanicButton;
