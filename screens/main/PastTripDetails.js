import React, { useState, createRef, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Image
} from 'react-native';
import { tripDetails } from '../../store/actions/menuActions';
import storage from '@react-native-firebase/storage';

import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../styles/Colors.js';
import { Icon } from '@rneui/themed';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { connect } from 'react-redux';
import roundRating from '../../store/util/roundRating';
import axios from 'axios';

const PastTripDetails = ({
    navigation,
    route, // Agrega route como prop
    getTripDetails,
    trip
}) => {

    const { tripId } = route.params;

    const [cost, setCost] = useState('');
    const [origin, setOrigin] = useState('');
    const [destination, setDestination] = useState('');
    const [distance, setDistance] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('Efectivo');
    const [idCustomer, setIdCustomer] = useState();
    const [customerName, setCustomerName] = useState('');
    const [customerRating, setCustomerRating] = useState('');
    const [customerImage, setCustomerImage] = useState('');

    const [loadTripInformation, setLoadTripInformation] = useState(true);

    const GOOGLE_MAPS_APIKEY = "AIzaSyDCTYqs_Jmm73H0IRieidmcvFFvFY0DMXM";

    const getImage = async () => {
        const img = storage().ref('/clientes/' + idCustomer);
        try {
            const url = await img.getDownloadURL();
            setCustomerImage(url);
        } catch (error) {
            console.log('Error al obtener la URL de descarga de la imagen:', error);
        }
    };

    useEffect(() => {
        getTripDetails(
            tripId,
            //onSuccess
            () => {
                console.log('endpoint existoso')
                setLoadTripInformation(false);
            },
            //onError
            () => {
                console.log("Error. Trip not found.");
            }
        )
    }, [loadTripInformation]);

    useEffect(() => {
        if (Object.keys(trip).length !== 0) {
            setCost(trip.cost);
            setDistance(trip.distance);
            setIdCustomer(trip.idCustomer);
            setCustomerName(trip.customerName);
            setCustomerRating(roundRating(trip.customerRating));
            getImage();


            //setOrigin(trip.origin);
            //setDestination(trip.destination);

            fetchLocation(trip.origin)
                .then(location => {
                    setOrigin(location);
                })
                .catch(error => {
                    console.error('Error al obtener la ubicación:', error);
                });
            fetchLocation(trip.destination)
                .then(location => {
                    setDestination(location);
                })
                .catch(error => {
                    console.error('Error al obtener la ubicación:', error);
                });


        }
    }, [trip]);

    const fetchLocation = async (direction) => {
        const fragment = direction.split(', ');
        console.log('Direccion: ' + direction);
        try {
            const response = await axios.get(
                `https://maps.googleapis.com/maps/api/geocode/json?latlng=${Number(fragment[0])},${Number(fragment[1])}&key=${GOOGLE_MAPS_APIKEY}`
            );
            if (response.data && response.data.results && response.data.results.length > 0) {
                const addressComponents = response.data.results[0].address_components;
                const formattedAddress = addressComponents
                    .map(component => component.long_name)
                    .join(', ');
                return formattedAddress
            }
        } catch (error) {
            console.error('Error al obtener la ubicación:', error);
        }
    };

    return (
        <View style={styles.mainBody}>
            <View style={styles.container}>
                <TouchableOpacity style={{ marginBottom: 15 }} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back-outline" size={25} color="#6F82A8" />
                </TouchableOpacity>
                <View style={styles.titleContainer}>
                    <Text style={styles.title}>Detalles de viaje</Text>
                </View>
            </View>

            <View style={styles.tripDetails}>

                <View style={styles.containerIconPerson}>
                    {customerImage ? (
                        <Image
                            source={{ uri: customerImage }}
                            style={{ width: 90, height: 90, marginRight: 10, borderRadius: 45 }}
                        />
                    ) : (
                        <Icon name='person' size={80} type='material' color={Colors.AZUL_OSCURO} />
                    )}
                    <View style={{ flexDirection: 'column' }}>
                        <View >
                            <Text style={styles.clientNameText}>{customerName}</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
                            <Icon name='star' size={30} type='material' color={Colors.ROSA_OSCURO} />
                            <Text style={styles.ratingText}>{customerRating}</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.locationSection}>
                    <View style={styles.locationContainer}>
                        <Ionicons
                            name={'location-outline'}
                            size={26}
                            color={Colors.AZUL_OSCURO}
                        />
                        <Text style={styles.location}>
                            {origin}
                        </Text>
                    </View>
                    <View style={styles.locationContainer}>
                        <Ionicons
                            name={'location-outline'}
                            size={26}
                            color={Colors.AZUL_OSCURO}
                        />
                        <Text style={styles.location}>
                            {destination}
                        </Text>
                    </View>
                    <View style={styles.distance}>
                        <Text style={styles.textDistance}>Distancia recorrida</Text>
                        <Text style={styles.textDistance}>{distance}</Text>
                    </View>
                </View>

                <View style={styles.paymentSection}>
                    <View style={styles.distance}>
                        <Text style={styles.paymentText}>Costo</Text>
                        <Text style={styles.paymentText}>₡ {cost}</Text>
                    </View>
                    <View style={styles.distance}>
                        <Text style={styles.paymentText}>Ganancia</Text>
                        <Text style={styles.paymentText}>₡ {cost}</Text>
                    </View>
                    <View style={styles.distance}>
                        <Text style={styles.paymentText}>Metodo de pago</Text>
                        <Text style={styles.paymentText}>{paymentMethod}</Text>
                    </View>
                </View>
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    mainBody: {
        flex: 1,
        alignItems: 'center'
    },
    container: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        borderBottomWidth: 1.5,
        borderBottomColor: '#6F82A8',
        marginTop: 20,
        paddingHorizontal: 25
    },
    tripDetails: {
        flex: 0.75,
        width: '100%',
        alignItems: 'center',
        backgroundColor: Colors.BLANCO_HUESO,
    },
    titleContainer: {
        flex: 1,
        alignItems: 'center',
    },
    title: {
        fontSize: 22,
        color: Colors.AZUL_OSCURO,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    containerIconPerson: {
        width: '90%',
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: Colors.AZUL_OSCURO,
        flex: 1,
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
    locationSection: {
        flexDirection: 'column',
        justifyContent: 'space-evenly',
        width: '90%',
        borderBottomWidth: 1,
        borderBottomColor: Colors.AZUL_OSCURO,
        flex: 1,
        paddingHorizontal: 10
    },
    paymentSection: {
        flexDirection: 'column',
        justifyContent: 'space-around',
        width: '90%',
        flex: 1,
        paddingHorizontal: 10
    },
    locationContainer: {
        flexDirection: 'row',
        paddingStart: 20,
    },
    location: {
        textAlign: 'center',
        color: Colors.AZUL_OSCURO,
        fontSize: 18,
        marginStart: 10
    },
    distance: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        color: 'red'
    },
    textDistance: {
        color: Colors.ROSA_OSCURO,
        fontSize: 18,
    },
    paymentText: {
        color: Colors.AZUL_OSCURO,
        fontSize: 18,
    }
});

const mapStateToProps = state => {
    return {
        trip: state.menuReducer.tripDetails,
    };
};

const mapDispatchToProps = dispatch => {
    return {
        getTripDetails: (tripId, successCb, errorCb) =>
            dispatch(tripDetails(tripId, successCb, errorCb)),
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(PastTripDetails);