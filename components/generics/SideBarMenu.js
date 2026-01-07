import React, { useState, useEffect } from "react";
import {
    Switch,
    View,
    StyleSheet,
    Text,
    TouchableOpacity,
    Image,
} from 'react-native';
import { Colors } from '../../styles/Colors.js';

import { connect } from 'react-redux';
import { activate } from '../../store/actions/menuActions.js';

const SideBarMenu = ({
    switchStatus,
    onPressSwitch,
    onPress,
    userInformation,
    vehicleInformation,
    lastTrips,
    closeSession,
    userId,
    updateAvailability
}) => {

    const [isEnabled, setIsEnabled] = useState(switchStatus);
    const toggleSwitch = () => { setIsEnabled(!isEnabled); onPressSwitch(!isEnabled); }

    useEffect(() => {
        let available = 1;
        if (!isEnabled) { available = 0 }
        updateAvailability(
            //body
            {
                id: userId,
                availability: available,
            },
            //onSuccess
            () => {
                console.log("Availability switched: " + available);
            },
            //onError
            () => {
                console.log("Error. Avilability not found.");
            }
        )
    }, [isEnabled]);

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.background}
                onPress={onPress}
            />
            <View style={[styles.menuContainerAvailable, isEnabled ? styles.menuContainerAvailable : styles.menuContainerNotAvailable]}>
                <View style={[styles.headerAvailable, isEnabled ? styles.headerAvailable : styles.headerNotAvailable]} >
                    <TouchableOpacity
                        onPress={() => onPress()}
                    >
                        {isEnabled ?
                            <Image style={styles.menuIcon} source={require('../../assets/cerrarPaloRosa.png')} />
                            :
                            <Image style={styles.menuIcon} source={require('../../assets/cerraRosaOscuro.png')} />
                        }
                    </TouchableOpacity>
                    <Text style={[styles.kaneTitleAvailable, isEnabled ? styles.kaneTitleAvailable : styles.kaneTitleNotAvailable]}>Kãnè Taxi</Text>
                </View>
                <View style={[styles.menuItemAvailable, isEnabled ? styles.menuItemAvailable : styles.menuItemNotAvailable]}>
                    <Text
                        style={[styles.textItemAvailable, isEnabled ? styles.textItemAvailable : styles.textItemNotAvailable]}
                        onPress={() => { userInformation(); onPress(); }}>
                        Información del usuario
                    </Text>
                </View>
                <View style={[styles.menuItemAvailable, isEnabled ? styles.menuItemAvailable : styles.menuItemNotAvailable]}>
                    <Text
                        style={[styles.textItemAvailable, isEnabled ? styles.textItemAvailable : styles.textItemNotAvailable]}
                        onPress={() => { vehicleInformation(); onPress(); }}>
                        Información del vehículo
                    </Text>
                </View>
                <View style={[styles.menuItemAvailable, isEnabled ? styles.menuItemAvailable : styles.menuItemNotAvailable]}>
                    <Text
                        style={[styles.textItemAvailable, isEnabled ? styles.textItemAvailable : styles.textItemNotAvailable]}
                        onPress={() => { lastTrips(); onPress(); }}>
                        Últimos viajes
                    </Text>
                </View>
                <View style={[styles.menuItemAvailable, isEnabled ? styles.menuItemAvailable : styles.menuItemNotAvailable]}>
                    <Text
                        style={[styles.textItemAvailable, isEnabled ? styles.textItemAvailable : styles.textItemNotAvailable]}
                        onPress={() => { { closeSession(); onPress(); } }}>
                        Cerrar Sesión
                    </Text>
                </View>
                <View style={styles.toggleContainer}>
                    {isEnabled ?
                        <Text style={[styles.textItemAvailable, isEnabled ? styles.textItemAvailable : styles.textItemNotAvailable]}>
                            Estoy disponible
                        </Text> :
                        <Text style={[styles.textItemAvailable, isEnabled ? styles.textItemAvailable : styles.textItemNotAvailable]}>
                            No estoy disponible
                        </Text>
                    }
                    <Switch
                        trackColor={{ false: '#767577', true: Colors.ROSA_PALO }}
                        thumbColor={isEnabled ? '#f4f3f4' : '#f4f3f4'}
                        onValueChange={toggleSwitch}
                        value={isEnabled}
                    />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    background: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    headerAvailable: {
        backgroundColor: Colors.AZUL_OSCURO,
        flexDirection: 'row',
        alignItems: 'center',
        height: 70,
        paddingLeft: 20,
        borderBottomColor: Colors.BLANCO_HUESO,
        borderBottomWidth: 1.0,
    },
    headerNotAvailable: {
        backgroundColor: Colors.BLANCO_HUESO,
        flexDirection: 'row',
        alignItems: 'center',
        height: 70,
        paddingLeft: 20,
        borderBottomColor: Colors.AZUL_OSCURO,
        borderBottomWidth: 1.0,
    },
    menuIcon: {
        height: 20,
        width: 20,
        resizeMode: 'contain',
    },
    menuContainerAvailable: {
        backgroundColor: Colors.AZUL_OSCURO,
        flexDirection: 'column',
        position: 'absolute',
        width: 270,
        height: '100%',
        elevation: 5,
    },
    menuContainerNotAvailable: {
        backgroundColor: Colors.BLANCO_HUESO,
        flexDirection: 'column',
        position: 'absolute',
        width: 270,
        height: '100%',
        elevation: 5,
    },
    kaneTitleAvailable: {
        fontSize: 30,
        textAlign: 'center',
        color: Colors.BLANCO_HUESO,
        paddingLeft: 25,
        fontWeight: 'bold',
    },
    kaneTitleNotAvailable: {
        fontSize: 30,
        textAlign: 'center',
        color: Colors.AZUL_OSCURO,
        paddingLeft: 25,
        fontWeight: 'bold',
    },
    menuItemAvailable: {
        width: '100%',
        padding: 15,
        borderBottomColor: Colors.BLANCO_HUESO,
        borderBottomWidth: 1.0,
    },
    menuItemNotAvailable: {
        width: '100%',
        padding: 15,
        borderBottomColor: Colors.CELESTE_PALIDO,
        borderBottomWidth: 1.0,
    },
    textItemAvailable: {
        color: Colors.BLANCO_HUESO,
        fontSize: 16,
    },
    textItemNotAvailable: {
        color: Colors.AZUL_OSCURO,
        fontSize: 16,
    },
    toggleContainer: {
        padding: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
});

const mapStateToProps = state => {
    return {
        userId: state.authReducer.id,
    };
};

const mapDispatchToProps = dispatch => {
    return {
        updateAvailability: (body, successCb, errorCb) =>
            dispatch(activate(body, successCb, errorCb)),
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(SideBarMenu);
