import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Icon } from '@rneui/themed';
import { Colors } from '../../styles/Colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import PrimaryButton from '../auth/PrimaryButton';
import SecundaryButton from '../auth/SecundaryButton';
import { fetchTripDetails } from '../../store/actions/tripActions';
import storage from '@react-native-firebase/storage';
import fetchLocation from '../../store/util/mapLocations';
import roundRating from '../../store/util/roundRating';

const TripInformation = ({
  trip,
  onPress,
  onPress2,
  onTripDetails
}) => {
  const [tripDetails, setTripDetails] = useState(null);
  const [cost, setCost] = useState('3.000');

  useEffect(() => {
    console.log('trip: ', trip);
  },[trip]);
 
  /*useEffect(() => {
    fetchTripDetails(
      trip.tripId,
      () => {
        console.log('endpoint existoso');       
    }, () => {
      console.log("Error. Trip not found.");
      })(
      (data) => { 
        fetchLocation(data.data.origin)
        .then(location => {
          setOrigin(location);
        })
        .catch(error => {
          console.error('Error al obtener la ubicación:', error);
        });
        fetchLocation(data.data.destination)
        .then(location => {
          setDestination(location);
        })
        .catch(error => {
          console.error('Error al obtener la ubicación:', error);
        });
      
      setDistance(data.data.distance);
      //setPaymentMethod(data.data.paymentMethod);
      setIdCustomer(data.data.idCustomer);
      setCustomerName(data.data.customerName);
      setCustomerRating(data.data.customerRating);
      setCost(data.data.cost);
      getImage();
      setTripDetails(data);
      onTripDetails(data);
      },
      (error) => {
        console.error(error);
      }
    );
  }, [trip.tripId]);*/  

  /*const getImage = async () => {
    const img = storage().ref('/clientes/' + idCustomer);
    try {
        const url = await img.getDownloadURL();
        setCustomerImage(url);
    } catch (error) {
        console.log('Error al obtener la URL de descarga de la imagen:', error);
    }
};*/ //TODO

const handleStartTrip = () => {
  onPress(tripDetails); // Llama a onPress y pasa tripDetails como argumento
};
      
  return (
    <View style={styles.container}>
      <View style={styles.border}>
        <Text style={styles.newTrip}>¡Nuevo Viaje!</Text>
        <View style={styles.section}>
          <Ionicons
            name={'location-outline'}
            size={28}
            color={Colors.AZUL_OSCURO}
            style={styles.icon}
          />
          <Text style={styles.location}>{trip.originName}</Text>
        </View>
        <View style={styles.section}>
          <Ionicons
            name={'location-outline'}
            size={28}
            color={Colors.AZUL_OSCURO}
            style={styles.icon}
          />
          <Text style={styles.location}>{trip.destinationName}</Text>
        </View>
        <View style={styles.containerIconPerson}>
        {trip.customerImage ? (
                        <Image
                            source={{ uri: customerImage }}
                            style={{ width: 90, height: 90, marginRight: 10, borderRadius: 45 }}
                        />
                    ) : (
                        <Icon name='person' size={80} type='material' color={Colors.AZUL_OSCURO} />
                    )}
            <View style={{ flexDirection: 'column' }}>
              <View >
                  <Text style={styles.clientNameText}>
                    {trip.clientName}
                  </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
                  <Icon name='star' size={30} type='material' color={Colors.ROSA_OSCURO} />
                  <Text style={styles.ratingText}>
                    {roundRating(trip.clientRating)}
                  </Text>
              </View>
            </View>
        </View>
        <View style={styles.sectionTop}>
          <View style={styles.sectionMoney}>
            <Text style={styles.earningsBold}>
              Ganancia:
            </Text>
            <Text style={styles.distance}>
              {'₡'+trip.paymentProfit}
            </Text>
          </View>
          <View style={styles.sectionMoney}>
            <Text style={styles.earningsBold}>
              Método de pago:
            </Text>
            <Text style={styles.distance}>
              {trip.paymentMethod}
            </Text>
          </View>
        </View>
        <View style={styles.sectionButtons}>
          <View style={styles.button}>
            <PrimaryButton text={'Aceptar'} disabled={false} onPress={onPress} />
          </View>
          <View style={styles.button}>
            <SecundaryButton text={'Rechazar'} disabled={false} onPress={onPress2} />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '100%',
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)'
  },
  border: {
    width: '100%',
    marginHorizontal: 25,
    position: 'absolute',
    alignSelf: 'center',
    borderTopWidth: 3,
    borderColor: Colors.CELESTE_PALIDO,
    backgroundColor: '#FFFFFF',
  },
  section: {
    flexDirection: 'row',
  },   
  sectionTop: {
    marginTop: 10,
  },    
  sectionMoney: {
    alignSelf: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },    
  sectionButtons: {
    marginTop: 20,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    marginVertical: 10,
    marginHorizontal: -50,
    width: 250,
  },
  icon: {
    marginLeft: 20, 
    marginRight: 10, 
    marginTop: 10, 
  },
  newTrip: {
    textAlign: 'center',
    fontSize: 40,
    alignSelf: 'center',
    color: Colors.AZUL_OSCURO,
    margin: 10,
    fontWeight: 'bold',
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.AZUL_OSCURO,
  },
  earningsBold: {
    textAlign: 'center',
    fontSize: 22,
    alignSelf: 'flex-start',
    color: Colors.AZUL_OSCURO,
    marginRight: 10,
    fontWeight: 'bold',
  },
  distance: {
    textAlign: 'center',
    fontSize: 22,
    alignSelf: 'flex-start',
    color: Colors.AZUL_OSCURO,
  },
  location: {
    textAlign: 'center',
    fontSize: 20,
    color: Colors.AZUL_OSCURO,
    marginTop: 10,
  },
  containerIconPerson: {
    width: '90%',
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    marginTop: 25,
    marginLeft: 30,
  },
  clientNameText: {
    fontSize: 18,
    color: Colors.AZUL_OSCURO,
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
    color: Colors.AZUL_OSCURO,
    margin: 10,
    fontWeight: 'bold',
    marginLeft: 66, 
    marginRight: 15, 
}
});

export default TripInformation;
