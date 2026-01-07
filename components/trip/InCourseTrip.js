import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../../styles/Colors';
import { Icon } from '@rneui/themed';
import { SocialIcon, SocialIconProps } from '@rneui/themed';
import PrimaryButton from '../auth/PrimaryButton';
import { Dimensions } from 'react-native';
import { TouchableOpacity } from 'react-native';
import WazeIcon from './WazeIcon';
import roundRating from '../../store/util/roundRating';

const windowWidth = Dimensions.get('window').width;

const InCourseTrip = ({
  tripDetails,
  name = "Nombre cliente",
  rating = "5",
  handleIconPress,
  onPress,
  onPressModal
}) => {
  return (
    <View style={styles.border}>
    {/* <TouchableOpacity onPress={onPressModal} > */}
    <View style={styles.topSection}>
      <Text style={styles.title}>
        {"Viajando con"}
      </Text>
      <WazeIcon latitud={9.998141} longitud={-84.119764} />
    </View>
      <View style={styles.containerIconPerson}>
          <Icon name='person' size={80} type='material' color={Colors.AZUL_OSCURO} />
          <View style={{ flexDirection: 'column' }}>
              <View onPress={onPressModal} >
                  <Text style={styles.clientNameText}>
                      {name}
                  </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'flex-end'}}>
                  <Icon name='star' size={30} type='material' color={Colors.ROSA_OSCURO} />
                  <Text style={styles.ratingText}>
                      {roundRating(rating)}
                  </Text>
              </View>
          </View>
      </View>
      <View style={styles.buttonsContainer}>
        <View style={styles.button}>
          <PrimaryButton
              text={'Finalizar Viaje'}
              disabled={false}
              onPress={() => onPress()}
          />
        </View>
      </View>
      {/* </TouchableOpacity> */}
    </View>
  );
};

const styles = StyleSheet.create({
  border: {
    width: '100%',
    alignSelf: 'center',
    borderTopWidth: 2,
    borderColor: Colors.CELESTE_PALIDO,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: '2%',
    paddingBottom: '5%'
  },
  topSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 10,
  },
  title: {
    textAlign: 'left',
    fontSize: 24,
    color: Colors.AZUL_OSCURO,
    fontWeight: 'bold',
  },
  clientNameText: {
    fontSize: 24,
    color: Colors.AZUL_OSCURO,
  },
  ratingText: {
    fontSize: 20,
    flexWrap: 'wrap',
  },
  containerIconPerson: {
      width: '100%',
      flexDirection: 'row',
      alignSelf: 'center',
      alignItems: 'center',
      marginLeft: 10,
  },
  button: {
    marginHorizontal: -(windowWidth * 0.22),
    width: windowWidth * 0.85,
  },
  buttonsContainer: {
    
    marginTop: windowWidth * 0.03,
    marginBottom: windowWidth * 0.01,
    marginHorizontal: 30,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default InCourseTrip;