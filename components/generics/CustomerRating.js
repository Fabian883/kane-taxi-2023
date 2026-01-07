import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Colors } from '../../styles/Colors';
import { Icon } from '@rneui/themed';
import PrimaryButton from '../auth/PrimaryButton';
import { customerRatingAction } from '../../store/actions/tripActions';
import { useDispatch } from 'react-redux';;
import storage from '@react-native-firebase/storage';

const CustomerRating = ({ 
  tripDetails,
  idCustomer,
  idTaxi,
  idRide,
  comment ='',
  name,
  onPress }) => {
  const [rating, setRating] = useState(0);
  const dispatch = useDispatch();
  const [customerImage, setCustomerImage] = useState('');

  useEffect(() => {
    getImage();
  }, []);
  
  const handleRatingSelect = (rating) => {
    setRating(rating);
    
  };

  const sendRatingToBackend = async () => {
    const onSuccessCb = () => {
      console.log('endpoint existoso'); 
    };
  
    const onErrorCb = () => {
      console.log("Error.");
    };
  
    customerRatingAction(
      { 
        idCustomer,
        idTaxi,
        idRide,
        rating ,
        comment
      }, 
      onSuccessCb,
      onErrorCb
    )(dispatch);
  }; 

  const getImage = async () => {
    const img = storage().ref('/clientes/' + 'klvYaMIF'/*idCustomer*/);
    try {
        const url = await img.getDownloadURL();
        setCustomerImage(url);
    } catch (error) {
        console.log('Error al obtener la URL de descarga de la imagen:', error);
    }
};
   
  return (
    <View style={styles.container}>
      <View style={styles.border}>
        <Text style={styles.newTrip}>¿Cómo estuvo tu viaje?</Text>
        <View style={styles.containerIconPerson}>
        {customerImage ? (
                        <Image
                            source={{ uri: customerImage }}
                            style={{ width: 90, height: 90, marginRight: 10, borderRadius: 45 }}
                        />
                    ) : (
                        <Icon name='person' size={80} type='material' color={Colors.AZUL_OSCURO} />
                    )}
          
          <View style={{ flexDirection: 'column' }}></View>
        </View>
        <View>
          <Text style={styles.clientNameText}>{name}</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
          <View style={styles.iconContainer}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity key={star} onPress={() => handleRatingSelect(star)}>
                <Icon
                  name={star <= rating ? 'star' : 'star-outline'}
                  size={30}
                  type="material"
                  color={Colors.ROSA_OSCURO}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={styles.sectionButtons}>
          <View style={styles.button}>
            <PrimaryButton
              text={'Enviar'}
              disabled={false}
              onPress={() => {
                sendRatingToBackend();
                onPress();
              }}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)'
  },
  border: {
    width: '95%',
    marginHorizontal: 25,
    position: 'absolute',
    alignSelf: 'center',
    borderWidth: 3,
    borderRadius: 30,
    borderColor: Colors.CELESTE_PALIDO,
    backgroundColor: '#FFFFFF',
  },
  section: {
    flexDirection: 'row',
  },   
  sectionMoney: {
    alignSelf: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },    
  sectionButtons: {
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 115,
  },
  button: {
    marginHorizontal: -50,
    width: 250,
  },
  icon: {
      left: 35, 
      right: 10, 
      top: 10, 
  },
  newTrip: {
    textAlign: 'center',
    fontSize: 40,
    alignSelf: 'center',
    color: '#6F82A8',
    margin: 10,
    fontWeight: 'bold',
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.AZUL_OSCURO,
  },
  earningsBold: {
    textAlign: 'center',
    fontSize: 22,
    alignSelf: 'flex-start',
    color: '#6F82A8',
    marginRight: 10,
    fontWeight: 'bold',
    top: 20, 
  },
  distance: {
    textAlign: 'center',
    fontSize: 22,
    alignSelf: 'flex-start',
    color: '#6F82A8',
    top: 20, 
  },
  location: {
    textAlign: 'center',
    fontSize: 20,
    color: '#6F82A8',
    left: 45, 
    top: 10, 
  },
  containerIconPerson: {
    width: '90%',
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    marginTop: 20,
    bottom: 10,
    marginLeft: 260,
  },
  clientNameText: {
      fontSize: 18,
      color: Colors.AZUL_OSCURO,
      marginBottom: 20,
      fontWeight: 'bold',
      alignSelf: 'center',
  },
  ratingText: {
    color: Colors.AZUL_OSCURO,
    fontSize: 20,
    marginStart: 5
  },
  earnings: {
    textAlign: 'center',
    fontSize: 24,
    alignSelf: 'flex-end',
    color: '#6F82A8',
    margin: 10,
    fontWeight: 'bold',
    left: 66, 
    right: 15, 
}
});

export default CustomerRating;