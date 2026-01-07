import React from 'react';
import { View, Image, TouchableOpacity, Linking } from 'react-native';

const WazeIcon = ({ latitud, longitud }) => {

  const openWaze = () => {
    const wazeUrl = `https://www.waze.com/ul?ll=${latitud},${longitud}&navigate=yes`;
    Linking.openURL(wazeUrl);
  };

  return (
    <TouchableOpacity onPress={openWaze}>
      <View>
        <Image
          source={require('../../assets/waze.png')}
          style={{ width: 50, height: 50 }}
        />
      </View>
    </TouchableOpacity>
  );
};

export default WazeIcon;
