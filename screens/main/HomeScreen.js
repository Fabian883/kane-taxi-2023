import React, { useState, useEffect,useRef } from 'react';
import { StyleSheet, View, Modal } from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import { connect } from 'react-redux';
import { NavigationConstants } from "../../constants/NavigationConstants";
import { Linking } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Dimensions } from 'react-native';
import { CommonActions } from '@react-navigation/native';
import { logout } from '../../store/actions/authActions';

import Map from '../../components/generics/Map';
import Header from '../../components/generics/Header';
import SideBarMenu from '../../components/generics/SideBarMenu';
import NewTripNotification from '../../components/trip/NewTripNotification';
import TripInformation from '../../components/trip/TripInformation';
import AcceptedTripNotification from '../../components/trip/AcceptedTripNotification';
import StartTrip from '../../components/trip/StartTrip';
import TripFinalDetails from '../../components/trip/TripFinalDetails';
import SearchingTrip from '../../components/trip/SearchingTrip';
import WelcomeMessage from '../../components/trip/WelcomeMessage';
import { getFCMToken } from '../../utils/pushNotifications';
import messaging from '@react-native-firebase/messaging';
import { Alert } from 'react-native';
import CustomerRating from '../../components/generics/CustomerRating';
import fetchLocation from '../../store/util/mapLocations';
import UpdateLocationService from '../../services/updateLocationService';
import PanicButton from '../../components/panic/panicButton';
import { panicAlertAction } from '../../store/actions/tripActions';

import { Image } from 'react-native';
import { Colors } from '../../styles/Colors';
import { tripMock } from '../../mock/tripMock';
import { acceptTripAction, beginTripAction, finishTripAction } from '../../store/actions/tripActions';
import InCourseTrip from '../../components/trip/InCourseTrip';
import { setCurrentLocationAction } from "../../store/actions/locationActions.js";
import FlashMessage, { showMessage } from 'react-native-flash-message';

const HomeScreen = ({ navigation,panicCall,cabbieId ,acceptTrip, startTrip, finishTrip, userId, setLocationInBackend }) => {
    const [onTrip, setOnTrip] = useState(false);
    const [isAvailable, setIsAvailable] = useState(true);
    const [showNotification, setShowNotification] = useState(false);
    const [showTripInformation, setShowTripInformation] = useState(false);
    const [showAcceptedNotification, setShowAcceptedNotification] = useState(false);
    const [showFinishNotification, setShowFinishNotification] = useState(false);
    const [showinCourseNotification, setShowinCourseNotification] = useState(false);
    const [displayedMenu, setDisplayedMenu] = useState(false);
    const [showTripRoute, setShowTripRoute] = useState(false);
    const [showTripFinalDetails, setShowTripFinalDetails] = useState(false);
    const [showCustomerRating, setShowCustomerRating] = useState(false);
    const [tripDetails, setTripDetails] = useState(null);
    const [beginLocation, setBeginLocation] = useState('');
    const [destinationLocation, setDestinationLocation] = useState('');
    const [isLocationServiceActive, setIsLocationServiceActive] = useState(false);
    const [showPanicButton, setshowPanicButton] = useState(false);

    const [actualTrip, setActualTrip] = useState({});
    
    useEffect(() => {
        console.log('useEffect')
        const interval = setInterval(() => {
          console.log('Llamando al servicio...');
          if(!onTrip){
            Geolocation.getCurrentPosition(
                (position) => {
                    setLocationInBackend(
                        {
                        id: userId,
                        longitud: position.coords.longitude,
                        latitud: position.coords.latitude,
                        },
                        //onSuccess
                        () => {                        
                        console.log(
                            "Se actualizo la ubicacion correctamente. lat: " +
                            position.coords.latitude +
                            " lng: " +
                            position.coords.longitude +
                            " id: " +
                            userId
                        );
                        },
                        //onError
                        () => {
                        console.log("Error al actualizar ubicacion");
                        }
                    );
                }
            )
        }
        }, 10* 60 * 1000); // 10 minutos en milisegundos
    
        return () => {
          clearInterval(interval); 
        };
      }, []);


    useEffect(() => {
        getFCMToken();
        const unsubscribe = messaging().onMessage(async remoteMessage => {
            console.log('NORIFICACIÓN RECIBIDA!');
            console.log(remoteMessage)
            //Alert.alert('A new FCM message arrived!!', JSON.stringify(remoteMessage));
            if (remoteMessage.notification.title === 'Nuevo viaje recibido') {
                console.log(remoteMessage)
                setActualTrip(remoteMessage.data);
                console.log('actualTrip')
                console.log(actualTrip);
                console.log('localizaciones')
                newTrip(actualTrip);
            }
        });
        return unsubscribe;
    }, []);

    const newTrip = () => {
        console.log("NEW TRIP: " + isAvailable);
        if (isAvailable && !onTrip) {
            //setIsAvailable(false);
            setOnTrip(true);
            setShowNotification(true);
        } else {
            console.log("Pero no está disponible :(");
        }
    }

    const declineTrip = () => {
        setIsAvailable(true);
        setShowTripInformation(false);
        setShowNotification(false);
        setOnTrip(false);
    }


    const navigateToUserInformation = () => {
        navigation.navigate(NavigationConstants.USER_INFORMATION);
    }

    const navigateToVehicleInformation = () => {
        navigation.navigate(NavigationConstants.VEHICLE_INFORMATION);
    }

    const navigateToLastTips = () => {
        navigation.navigate(NavigationConstants.LAST_TRIPS);
    }

    function sleep(milliseconds) {
        return new Promise(resolve => setTimeout(resolve, milliseconds));
    }

    async function showAcceptedTripNotification() {
        console.log('id trip' + actualTrip.tripId);
        console.log('id taxi' + userId);
        values = { idTrip: actualTrip.tripId, idTaxi: userId }
        console.log(values)
        acceptTrip(
            values,
            () => {
                setShowTripInformation(false); setShowTripRoute(true);
                console.log('Viaje aceptado');
            },
            () => {
                showMessage({
                    message: 'Error al aceptar el viaje.',
                    type: 'Error',
                    icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                    backgroundColor: Colors.ROSA_OSCURO,
                    duration: 4000,
                });
            }
        );
        setShowFinishNotification(true);
        setShowAcceptedNotification(true);
        await sleep(3000); // 1000 = 1s
        setShowAcceptedNotification(false);
        setshowPanicButton(true);
    };

    const handleStartTrip = () => {
        console.log('Iniciar viaje ', actualTrip.tripId)
        startTrip(
            {
                idTrip: actualTrip.tripId,
            },
            () => {
                console.log('Viaje iniciado');
                setShowAcceptedNotification(false);
                setShowFinishNotification(false);
                setShowinCourseNotification(true);
            },
            () => {
                showMessage({
                    message: 'Error al iniciar el viaje.',
                    type: 'Error',
                    icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                    backgroundColor: Colors.ROSA_OSCURO,
                    duration: 4000,
                });
            }
        )

    };

    const handleFinishTrip = () => {
        finishTrip(
            {
                idTrip: actualTrip.tripId,
            },
            () => {
                console.log('Viaje finalizado');
                setShowinCourseNotification(false);
                setShowTripFinalDetails(true);
                setShowTripRoute(false);
                setOnTrip(false);
                setShowCustomerRating(true);
                setshowPanicButton(false);
                console.log(":))")
            },
            () => {
                showMessage({
                    message: 'Error al finalizar el viaje.',
                    type: 'Error',
                    icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                    backgroundColor: Colors.ROSA_OSCURO,
                    duration: 4000,
                });
            }
        );



    };

    const getPosition = () => {
        return new Promise((resolve, reject) => {
            Geolocation.getCurrentPosition(
                position => {
                    const currentPosition = {
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude
                    };
                    const formattedPosition = `${currentPosition.latitude}, ${currentPosition.longitude}`;
                    resolve(formattedPosition);
                },
                error => {
                    reject(new Error("No se pudo obtener la ubicación actual. Verifique los permisos y la conexión GPS."));
                },
                { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
            );
        });
    };


    const HandlepanicAlert = async () => {
        try {
            const  currentPosition = await getPosition();
            //console.log(actualTrip);
            //console.log("currentPostion " + currentPosition);
            //console.log("idTrip" + actualTrip.tripId);
            //console.log("idCabbie" + cabbieId);
            //console.log("idCustomer" + actualTrip.clientId);
            panicCall(
            {
              currentPosition : currentPosition,
              idTrip: actualTrip.idTrip,
              idCabbie: cabbieId,
              idCustomer: actualTrip.idCustomer,
              isCustomer: false,
            },
            () => {
                showMessage({
                    message: 'Se ha enviado una notificación a la controladora',
                    type: 'danger',
                    icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                    duration: 4000,
                });
            },
            () => {
                showMessage({
                    message: 'Error al notificar a la controladora.',
                    type: 'Error',
                    icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                    backgroundColor: Colors.ROSA_OSCURO,
                    duration: 4000,
                });
            }
          );
        } catch (error) {
            showMessage({
                message: 'Ha ocurrido un error enviando la notificación.',
                type: 'Error',
                icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                backgroundColor: Colors.ROSA_OSCURO,
                duration: 4000,
            });
        }
    };


    const closeSession = () => {
        console.log('Cerrando sesión');
        AsyncStorage.setItem('token', null);
        navigation.navigate(NavigationConstants.LOGIN);
    }


    const location = async () => {
        if (tripDetails) {
          const origin = await fetchLocation(tripDetails.data.origin);
          setBeginLocation(origin);
          const destination = await fetchLocation(tripDetails.data.origin);
          setDestinationLocation(destination);
        }
    };

    useEffect(() => {
        location(); // Llamar a location cuando el componente se monta o cuando tripDetails cambie
    }, [tripDetails]);

    return (
        <View>
            <View style={styles.Container}>
                <UpdateLocationService isServiceActive={isAvailable}></UpdateLocationService>       
                <PanicButton onPress={HandlepanicAlert} visible={showPanicButton} />
                <Modal transparent={true} visible={displayedMenu}>
                    <SideBarMenu
                        switchStatus={isAvailable}
                        onPressSwitch={(status) => { setIsAvailable(status); }}
                        onPress={() => { setDisplayedMenu(!displayedMenu); }}
                        userInformation={navigateToUserInformation}
                        vehicleInformation={navigateToVehicleInformation}
                        lastTrips={navigateToLastTips}
                        closeSession={closeSession}
                    ></SideBarMenu>
                </Modal>
                <View style={styles.header}>
                    <Header onPress={() => { setDisplayedMenu(!displayedMenu) }}>
                    </Header >
                </View>
                <View style={styles.map}>
                    <Map tripDetails={actualTrip} showRoute={showTripRoute} />
                </View>
                <View style={styles.bottom}>
                    {(!isAvailable && !onTrip) &&
                        <WelcomeMessage
                            onPress={() => { setDisplayedMenu(!displayedMenu); }}
                        ></WelcomeMessage>
                    }
                    {(isAvailable && !onTrip) &&
                        <SearchingTrip></SearchingTrip>
                    }
                    {showNotification &&
                        <NewTripNotification
                            earnings={actualTrip.paymentProfit}
                            beginLocation={actualTrip.originName}
                            destinyLocation={actualTrip.destinationName}
                            distance={actualTrip.distance}
                            mock={tripMock}
                            onPress={() => { setShowNotification(false); setShowTripInformation(true); }}
                        ></NewTripNotification>
                    }

                    <Modal transparent={true} visible={showTripInformation}>
                        <TripInformation                   
                            onPress={() => { showAcceptedTripNotification(); }} 
                            onPress2={() => { declineTrip()}}
                            onTripDetails={(details) => {setTripDetails(details);}}
                            trip = {actualTrip}>  
                        </TripInformation>
                    </Modal>           
                    
                    { showFinishNotification &&(
                        <StartTrip   
                        tripDetails={actualTrip}                    
                        name={actualTrip.clientName}
                        rating={actualTrip.clientRating} 
                        onPress={() => {handleStartTrip()}} 
                        onPressModal={()=>{setShowAcceptedNotification(true)}} />
                    )}
                    {showinCourseNotification && (
                        <InCourseTrip
                        tripDetails={actualTrip} 
                        name={actualTrip.clientName}
                        rating={actualTrip.clientRating} 
                        onPress={() => {handleFinishTrip()}} 
                        onPressModal={()=>{setShowAcceptedNotification(true)}}/>
                    )}
                    <Modal transparent={true} visible={showAcceptedNotification}>
                        <AcceptedTripNotification
                            earnings={actualTrip.paymentProfit}
                            beginLocation={actualTrip.originName}
                            destinyLocation={actualTrip.destinationName}
                            paymentMethod={tripMock.paymentMethod}
                            distance={actualTrip.distance}
                            name={actualTrip.clientName}
                            onPress={() => setShowAcceptedNotification(false)}
                        ></AcceptedTripNotification>
                    </Modal>
                    {tripDetails &&(
                    <Modal transparent={true} visible={showTripFinalDetails}>
                        <TripFinalDetails
                        tripDetails={actualTrip} 
                        earnings={actualTrip.paymentProfit}
                        beginLocation={actualTrip.originName}
                        destinyLocation={actualTrip.destinationName}
                        paymentMethod={actualTrip.paymentMethod}
                        name={actualTrip.clientName}
                        distance={actualTrip.distance} 
                        rating={actualTrip.clientRating}
                        onPress={() => {setShowTripFinalDetails(false);setShowCustomerRating(true);}}></TripFinalDetails>
                    </Modal>
                    )}
                    <Modal transparent={true} visible={showCustomerRating}>
                        <CustomerRating
                            tripDetails={actualTrip}
                            idCustomer={actualTrip.clientId}
                            idTaxi={userId}
                            idRide={actualTrip.tripId}
                            name={actualTrip.clientName}
                            onPress={() => setShowCustomerRating(false)}></CustomerRating>
                    </Modal>
                </View>
            </View>
            <FlashMessage position={'top'}/>              
        </View >
    )
}

const styles = StyleSheet.create({
    Container: {
        height: '100%',
        width: "100%",
        alignItems: 'center',
    },
    header: {
        height: "9%",
        width: "100%",
    },
    map: {
        flex: 1,
        width: "100%",
    },
    bottom: {
        height: 'auto',
        width: "100%",
    },
});

const mapStateToProps = state => {
    return {
        cabbieId: state.authReducer.id,
        actualTrip: state.tripReducer.actualTrip,
        actualTripBackend: state.tripReducer.actualTrip,
        userId: state.authReducer.id,
    };
};

const mapDispatchToProps = dispatch => {
    return {
        panicCall: (body, successCb, errorCb) =>
            dispatch(panicAlertAction(body, successCb, errorCb)),
        acceptTrip: (body, successCb, errorCb) =>
            dispatch(acceptTripAction(body, successCb, errorCb)),
        startTrip: (body, successCb, errorCb) =>
            dispatch(beginTripAction(body, successCb, errorCb)),
        finishTrip: (body, successCb, errorCb) =>
            dispatch(finishTripAction(body, successCb, errorCb)),
        setLocationInBackend: (body, successCb, errorCb) =>
            dispatch(setCurrentLocationAction(body, successCb, errorCb)),
        
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(HomeScreen);


