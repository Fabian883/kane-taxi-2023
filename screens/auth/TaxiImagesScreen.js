import { StatusBar } from 'expo-status-bar';
import React, { useState, createRef, useRef } from 'react';
import { connect } from 'react-redux';
import {
    StyleSheet,
    TextInput,
    View,
    Text,
    Image,
    ScrollView,
    Keyboard,
    TouchableOpacity,
    KeyboardAvoidingView,
} from 'react-native';

import { Colors } from '../../styles/Colors';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import RBSheet from 'react-native-raw-bottom-sheet';
import ImagePicker from '../../components/generics/ImagePicker';
import { NavigationConstants} from '../../constants/NavigationConstants';
import { driverRegister, taxiRegister } from '../../store/actions/authActions';
import { uploadPhotoAndGetLink } from '../../store/util/imageRequests';
import Container from '../../components/auth/Container';
import FlashMessage, { showMessage } from 'react-native-flash-message';

const TaxiImagesScreen = ({
    navigation, 
    route,
    registerPerson,
    registerVehicle,}) => {

    const [CarFrontSidePhoto, setCarFrontSidePhoto] = useState('');
    const [CarLeftSidePhoto, setCarLeftSidePhoto] = useState('');
    const [CarRightSidePhoto, setCarRightSidePhoto] = useState('');
    const [CarBackSidePhoto, setCarBackSidePhoto] = useState('');
    
    let {values} = route.params;
    let {carValues} = route.params;


    // Function to handle registration
    const handleRegister = () =>{

        carValues = {
            ...carValues,
            taxiFrontPhoto: CarFrontSidePhoto,
            taxiLeftPhoto: CarLeftSidePhoto,         //TODO: FIREBASE
            taxiRightPhoto: CarRightSidePhoto,
            taxiBackPhoto: CarBackSidePhoto, 
        }


        console.log("VALUES:")
        console.log(values)

        console.log("CARVALUES:")
        console.log(carValues)
        
        registerPerson(
            values,
            ()=>{console.log("Persona Registrada!!"); 
                registerVehicle(
                    carValues,
                    //On Success
                    ()=>{ 
                            console.log("Vehiculo registrado");
                            showMessage({
                                message: 'Su vehiculo se ha registrado con éxito.',
                                type: 'success',
                                icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                                duration: 4000,
                                animated: true,
                            }); 
                            navigation.navigate(NavigationConstants.REGISTER_SUCCESS)
                        },
                    //On Error
                    ()=>{ 
                            console.log("Error al registrar el vehiculo"); 
                            showMessage({
                                message: 'Ha ocurrido un problema intentelo de nuevo',
                                type: 'success',
                                backgroundColor: Colors.ROSA_OSCURO,
                                icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                                duration: 4000,
                                animated: true,
                            });
                            navigation.navigate(NavigationConstants.LOGIN)
                        }
                )
            },
            ()=>{console.log("Error al registrar la persona")}
        );        
    };

    const handleFrontPhoto = async (img) => {
        const url = await uploadPhotoAndGetLink('taxiFront/'+img.fileName, img.uri);
        setCarFrontSidePhoto(url);
    }

    const handleLeftPhoto = async (img) => {
        const url = await uploadPhotoAndGetLink('taxiLeft/'+img.fileName, img.uri);
        setCarLeftSidePhoto(url);
    }

    const handleRightPhoto = async (img) => {
        const url = await uploadPhotoAndGetLink('taxiRight/'+img.fileName, img.uri);
        setCarRightSidePhoto(url);
    }

    const handleBackPhoto = async (img) => {
        const url = await uploadPhotoAndGetLink('taxiBack/'+img.fileName, img.uri);
        setCarBackSidePhoto(url);
    }

    return (
        <>
        <View style={styles.mainBody}>
            <Container>
                <KeyboardAvoidingView enabled>
                    <Text
                        style={styles.RegistrationTitle}>
                        Crear cuenta 5/5
                    </Text>
                    <ImagePicker filePrefix={"taxiFront-"} fileName={carValues.plateNumber}
                    onImageReturned={img => handleFrontPhoto(img)}
                    placeholder='Foto del frente de su vehículo'/>
                    <ImagePicker filePrefix='taxiLeft-' fileName={carValues.plateNumber}
                    onImageReturned={img => handleLeftPhoto(img)}
                    placeholder='Foto de la parte izquierda de su vehículo'/>
                    <ImagePicker filePrefix='taxiRight-' fileName={carValues.plateNumber}
                    onImageReturned={img => handleRightPhoto(img)}
                    placeholder='Foto de la parte derecha de su vehículo'/>
                    <ImagePicker
                    filePrefix='taxiBack-' fileName={carValues.plateNumber}
                    onImageReturned={img => handleBackPhoto(img)}
                    placeholder='Foto de la parte trasera de su vehículo'/>

                    <TouchableOpacity style={styles.button} 
                    activeOpacity={0.5}>
                        
                        <Text style={styles.buttonText}
                        onPress={handleRegister}>                
                        Registrarse</Text>
                    </TouchableOpacity>
                    <Text
                        style={styles.registerText}
                        onPress={() => navigation.goBack()}>
                        Volver
                    </Text>
                </KeyboardAvoidingView>
            </Container>
        </View >
        <FlashMessage position={'top'}/>  
        </>
        
    )

}

const styles = StyleSheet.create({
    mainBody: {
        flex: 1,
        justifyContent: 'center',
        alignContent: 'center',
        backgroundColor: '#6F82A8',
    },
    container: {
        backgroundColor: '#F5F5F5',
        marginLeft: 25,
        marginRight: 25,
        borderRadius: 20,
        padding: 10,
    },
    section: {
        backgroundColor: '#F5F5F5',
        flexDirection: 'row',
        alignContent: 'center',
        justifyContent: 'center',
    },
    countryCode: {
        height: 52,
        paddingLeft: 15,
        paddingRight: 15,
        borderWidth: 3,
        borderRadius: 10,
        borderColor: '#F6BDBA',
        fontSize: 20,
        backgroundColor: '#FFFFFF',
        marginTop: 15,
        marginRight: 15,
    },
    logo: {
        width: '50%',
        height: 145,
        resizeMode: 'contain',
        margin: 10,
    },
    button: {
        backgroundColor: '#6F82A8',
        borderWidth: 0,
        height: 50,
        width: '55%',
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
        borderRadius: 30,
        marginTop: 30,
        marginBottom: 10,
    },
    buttonText: {
        color: '#F5F5F5',
        paddingVertical: 10,
        fontSize: 20,
        fontWeight: 'bold',
    },
    input: {
        flex: 1,
        height: 52,
        paddingLeft: 15,
        paddingRight: 15,
        borderWidth: 3,
        borderRadius: 10,
        borderColor: '#F6BDBA',
        fontSize: 15,
        backgroundColor: '#FFFFFF',
        marginTop: 15,
    },
    swordText: {
        textAlign: 'center',
        alignSelf: 'flex-start',
        fontSize: 17,
        color: '#6F82A8',
        marginTop: 10,
    },
    RegistrationTitle: {
        textAlign: 'center',
        fontSize: 36,
        alignSelf: 'center',
        color: '#6F82A8',
        margin: 10,
        fontWeight: 'bold',
    },
    registerText: {
        textAlign: 'center',
        fontSize: 16,
        alignSelf: 'center',
        color: '#6F82A8',
        margin: 2,
    },
});

const mapStateToProps = state => {
    return {
      name: state.authReducer.name,
    };
  };
  
  const mapDispatchToProps = dispatch => {
    return {
        registerPerson: (body, successCb, errorCb) =>
        dispatch(driverRegister(body, successCb, errorCb)),
        registerVehicle: (body, successCb, errorCb) =>
        dispatch(taxiRegister(body,successCb,errorCb)),
    };
  };

export default connect(mapStateToProps,mapDispatchToProps)(TaxiImagesScreen);