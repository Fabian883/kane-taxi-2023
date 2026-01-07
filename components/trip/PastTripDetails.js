import React, { useState } from 'react';
import {
    Switch,
    View,
    StyleSheet,
    Text,
    Modal,
    ScrollView
} from 'react-native';
import { Colors } from '../../styles/Colors.js';
import { Icon } from '@rneui/themed';
import PrimaryButton from '../auth/PrimaryButton.js';
import Ionicons from 'react-native-vector-icons/Ionicons';

const PastTripDetails = ({
    earnings = "₡ 3.000",
    beginLocation = 'Posición de inicio',
    destinyLocation = 'Posición de destino',
    distance = '3,4 km',
    paymentMethod = 'Efectivo',
    onPress,
}) => {

    return (

        <View style={styles.backgroundModal}>

            <View style={styles.modalContent}>
                <Text style={styles.Title}>Detalles</Text>

                <View style={styles.containerIconPerson}>
                    <Icon name='person' size={80} type='material' color={Colors.AZUL_OSCURO} />
                    <View style={{ flexDirection: 'column' }}>
                        <View >
                            <Text style={styles.clientNameText}>Nombre de la cliente</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
                            <Icon name='star' size={30} type='material' color={Colors.ROSA_OSCURO} />
                            <Text style={styles.ratingText}>4.3</Text>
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
                            {beginLocation}
                        </Text>
                    </View>
                    <View style={styles.locationContainer}>
                        <Ionicons
                            name={'location-outline'}
                            size={26}
                            color={Colors.AZUL_OSCURO}
                        />
                        <Text style={styles.location}>
                            {destinyLocation}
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
                        <Text style={styles.paymentText}>{earnings}</Text>
                    </View>
                    <View style={styles.distance}>
                        <Text style={styles.paymentText}>Ganancia</Text>
                        <Text style={styles.paymentText}>{earnings}</Text>
                    </View>
                    <View style={styles.distance}>
                        <Text style={styles.paymentText}>Metodo de pago</Text>
                        <Text style={styles.paymentText}>{paymentMethod}</Text>
                    </View>
                </View>

                <PrimaryButton text={'Cerrar'}
                    disabled={false}
                    onPress={() => onPress()}
                >
                </PrimaryButton>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({

    //Modal Ultimos viajes
    backgroundModal: {
        flex: 1,
        padding: 30,
        paddingTop: 150,
        paddingBottom: 120
    },
    modalContent: {
        alignItems: 'center',
        backgroundColor: Colors.BLANCO_HUESO,
        paddingBottom: 10,
        borderRadius: 15,
        height: '100%',
        width: '100%',
        justifyContent: 'space-between',
    },
    Title: {
        color: Colors.AZUL_OSCURO,
        fontWeight: 'bold',
        fontSize: 32,
        marginTop: 10,
        alignSelf: 'center',
    },
    containerIconPerson: {
        width: '90%',
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1.5,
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
        borderBottomWidth: 1.5,
        borderBottomColor: Colors.AZUL_OSCURO,
        flex: 1.5,
        paddingTop: 8,
        paddingBottom: 5,
        paddingHorizontal: 10
    },
    paymentSection: {
        flexDirection: 'column',
        justifyContent: 'space-around',
        width: '90%',
        flex: 1.5,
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

export default PastTripDetails;