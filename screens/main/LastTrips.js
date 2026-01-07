import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    ScrollView,
    Image,
} from 'react-native';
import { NavigationConstants } from '../../constants/NavigationConstants';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../styles/Colors.js';
import { Icon } from '@rneui/themed';
import storage from '@react-native-firebase/storage';

import { lastTrips } from '../../store/actions/menuActions';
import { connect } from 'react-redux';

import { TouchableOpacity } from 'react-native-gesture-handler';
import roundRating from '../../store/util/roundRating';

const LastTrips = ({ navigation, getLastTrips, trips, userId }) => {
    const [lastTrips, setLastTrips] = useState([]);
    const [loadTripsInformation, setLoadTripsInformation] = useState(true);
    const [informationReady, setInformationReady] = useState(false);

    const getImage = async (idCustomer) => {
        const img = storage().ref('/clientes/' + idCustomer);
        try {
            const url = await img.getDownloadURL();
            console.log('url: ' + url);
            return url;
        } catch (error) {
            console.log('Error al obtener la URL de descarga de la imagen:', error);
            return null;
        }
    };

    useEffect(() => {
        getLastTrips(
            userId,
            // onSuccess
            () => {
                console.log('endpoint lastTrips existoso');
                setInformationReady(true);
                setLoadTripsInformation(false);
            },
            // onError
            () => {
                console.log('Error. Trips not found.');
            }
        );
    }, [loadTripsInformation]);

    useEffect(() => {
        if (Object.keys(trips).length !== 0 && informationReady) {
            const loadImages = async () => {
                const tripsWithImages = await Promise.all(
                    trips.map(async (trip) => {
                        const image = await getImage(trip.idCustomer);
                        return { ...trip, image };
                    })
                );
                setLastTrips(tripsWithImages);
            };

            loadImages();
        }
    }, [trips, informationReady]);

    return (
        <View style={styles.mainBody}>
            <View style={styles.container}>
                <TouchableOpacity
                    style={{ marginBottom: 15 }}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={25} color="#6F82A8" />
                </TouchableOpacity>
                <View style={styles.titleContainer}>
                    <Text style={styles.title}>Últimos viajes</Text>
                </View>
            </View>
            <ScrollView style={{ width: '100%', backgroundColor: Colors.BLANCO_HUESO }}>
                <View style={{ width: '85%', alignSelf: 'center' }}>
                    {lastTrips.map((trip, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.containerIconPerson}
                            onPress={() => navigation.navigate(NavigationConstants.PAST_TRIP_DETAILS, { tripId: trip.id })}
                        >
                            {trip.image ? (
                                <Image
                                    source={{ uri: trip.image }}
                                    style={{ width: 90, height: 90, marginRight: 10, borderRadius: 45 }}
                                />
                            ) : (
                                <Icon name="person" size={90} type="material" color={Colors.AZUL_OSCURO} />
                            )}
                            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                <View style={{ flexDirection: 'column' }}>
                                    <View>
                                        <Text style={styles.clientNameText}>{trip.customerName}</Text>
                                    </View>
                                    <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
                                        <Icon name="star" size={30} type="material" color={Colors.ROSA_OSCURO} />
                                        <Text style={styles.ratingText}>{ roundRating(trip.customerScore) }</Text>
                                    </View>
                                </View>
                                <View style={{ justifyContent: 'flex-end' }}>
                                    <Ionicons name="arrow-forward" size={25} color="#6F82A8" />
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    mainBody: {
        flex: 1,
        alignItems: 'center',
    },
    container: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        borderBottomWidth: 1.5,
        borderBottomColor: '#6F82A8',
        marginTop: 20,
        paddingHorizontal: 25,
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
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: Colors.AZUL_OSCURO,
        marginTop: 10,
        paddingBottom: 10
    },
    clientNameText: {
        fontSize: 18,
        color: Colors.AZUL_OSCURO,
    },
    ratingText: {
        color: Colors.AZUL_OSCURO,
        fontSize: 20,
        marginStart: 5,
    },
});

const mapStateToProps = (state) => {
    return {
        trips: state.menuReducer.lastTrips,
        userId: state.authReducer.id,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        getLastTrips: (userId, successCb, errorCb) =>
            dispatch(lastTrips(userId, successCb, errorCb)),
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(LastTrips);
