import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image
} from 'react-native';


const Header = ({onPress}) => {

  return (
    <View style={styles.header}>
        <TouchableOpacity
          onPress={()=>onPress()}
        >
          <Image style={styles.menu} source={require('../../assets/menu9.png')} />
        </TouchableOpacity>
      <Text style={styles.kaneTitle}>Kãnè Taxi</Text>
      <View>
        <Image style={styles.logo}
          source={require('../../assets/kane-logo.png')}
        />
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#6F82A8',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '100%',
    paddingLeft: 20,
    paddingRight: 20,
    zIndex: 2
  },
  kaneTitle: {
    fontSize: 30,
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
  },
  logo: {
    height: 50,
    width: 50,
    resizeMode: 'contain',
  },
  menu: {
    height: 40,
    width: 40,
    resizeMode: 'contain',
  }
});