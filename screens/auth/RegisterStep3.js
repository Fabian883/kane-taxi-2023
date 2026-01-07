import { StatusBar } from 'expo-status-bar';
import React, { useState, createRef } from 'react';
import {
    StyleSheet,
    TextInput,
    View,
    Text,
    ScrollView,
    Image,
    Keyboard,
    TouchableOpacity,
    KeyboardAvoidingView,
} from 'react-native';

import PrimaryButton from '../../components/auth/PrimaryButton';
import ImagePicker from '../../components/generics/ImagePicker';
import InputText from '../../components/auth/InputText';
import Container from '../../components/auth/Container';
import { NavigationConstants } from '../../constants/NavigationConstants';
import { uploadPhotoAndGetLink } from '../../store/util/imageRequests';

const RegisterStep3 = ({navigation, route}) => {
    // Define states for vehicle license, car area, and images of vehicle license, property, and label
    const [vehiclelicense, setVehicleLicense] = useState('');
    const [validVehicleLicense,setValidvehicleLicense] = useState(true);
    const [CarArea, setCarArea] = useState('');
    const [validCarArea,setValidCarArea]=useState(true);
    const [vehicleLicensePic, setVehicleLicensePic] = useState(null);
    const [vehiclePropertyPic, setVehiclePropertyPic] = useState(null);
    const [carLabelPic, setCarLabelPic] = useState(null);
    const [errorMessage,setErrorMessage] = useState('');

    // WARNING: DO NOT PUSH TO MAIN IF debugMode = true
    const [debugMode] = useState(false);

    // Function to handle Next button press
    const handleNextButtonPress = () => {
        console.log('STEP 3:');
        console.log('Placa de su Vehiculo:', vehiclelicense);
        console.log('Area de su vehiculo:', CarArea);
        console.log('Foto marchamo: ',carLabelPic);
    }

    // Function to handle changes in vehicle license input
    const handleCheckLicensePlate = (text) => {
        let re = /^([A-Z]{3}\d{3})$|^\d{6}$/;
      
        // Eliminar símbolos y convertir letras minúsculas a mayúsculas
        text = text.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
        console.log(text);
        setVehicleLicense(text);
        if (re.test(text)) {
            if (debugMode) {
                console.log("Placa válida");
            }
            setValidvehicleLicense(true);
            setErrorMessage(false);
        } else {
            if (debugMode) {
                console.log("Placa inválida");
            }
            setValidvehicleLicense(false);
            setErrorMessage("La placa no tiene el formato correcto");
        }
    };
      

    // Function to handle changes in car area input
    const handleCheckArea = (text) => {
        let validAreas = ["San José", "San José ", "Alajuela", "Alajuela ","Cartago", "Cartago ", "Heredia", "Heredia ", "Guanacaste", "Guanacaste ", "Puntarenas", "Puntarenas ", "Limón", "Limón "];
        setCarArea(text);
        if (validAreas.includes(text)) {
            if (debugMode) {
                console.log("Área válida");
            }
            setValidCarArea(true);
            setErrorMessage(false);
        } else {
            if (debugMode) {
                console.log("Área inválida");
            }
            setValidCarArea(false);
            setErrorMessage("El area del vehiculo no es correcta");
        }
    }

    // Function to handle changes in vehicle property image
    const handleVHPropertyPic = async (img) => {
        const url = await uploadPhotoAndGetLink('tituloPropiedad/'+img.fileName,img.uri);
        setVehiclePropertyPic(url);
    } 

    const handleVehicleLicensePic = async (image) => {
        const url = await uploadPhotoAndGetLink('plateNumber/'+image.fileName, image.uri);
        setVehicleLicensePic(url);
    }

    const handleCarLabelPic = async (image) => {
        const url = await uploadPhotoAndGetLink('marchamo/'+image.fileName, image.uri);
        setCarLabelPic(url);
    }


    // Function to handle registration and navigate to next step
    const handleRegistration = () =>{
        let {values} = route.params;
        console.log(values);

        values = {...values, plateNumber: vehiclelicense, password:"patito20."}

        let carValues = {
            plateNumber:vehiclelicense,
            area: CarArea,
            vehiclePlatePhoto: vehicleLicensePic,
            propertyTitlePhoto: vehiclePropertyPic,   
            marchamoPhoto: carLabelPic, 
        }
        handleNextButtonPress();
        navigation.navigate(NavigationConstants.REGISTER4, {values, carValues })
    }


    const validateForm = () => {
        let validForm = true;
        if (!debugMode) {
            if (!validVehicleLicense) {
            validForm = false;
            console.log(validForm)
            }
            if (!validCarArea || CarArea.trim() === "") {
            validForm = false;
            }
            if(carLabelPic == '') { validForm = false; }
            if(vehicleLicensePic == '') { validForm = false; }
            if(vehiclePropertyPic == '') { validForm = false; }
        }
        return validForm;
    };
    
    // Render the component
    return (
        <View style={styles.mainBody}>
            <Container>
                <KeyboardAvoidingView enabled>
                    
                    <Text
                        style={styles.RegistrationTitle}>
                        Crear cuenta 3/5
                    </Text>

                    <InputText
                        text={'Placa de su Vehiculo'}
                        max={6}
                        onChange={text =>
                            handleCheckLicensePlate(text)
                        }
                    />
                    <InputText
                        text={'Area de su vehiculo'}
                        max={20}
                        onChange={text => 
                            handleCheckArea(text)
                        }
                    />

                    <ImagePicker
                    placeholder='Foto de la placa del vehiculo'
                    filePrefix={"placa-"} fileName={vehiclelicense}
                    onImageReturned={img => handleVehicleLicensePic(img) }
                    />
                    <ImagePicker
                    placeholder='Foto del titulo de propiedad del vehiculo'
                    filePrefix={"tituloPropiedad-"} fileName={vehiclelicense}
                    onImageReturned={img => handleVHPropertyPic(img)}
                    />
                    <ImagePicker
                    placeholder='Foto del marchamo de su vehiculo'
                    filePrefix={"marchamo-"} fileName={vehiclelicense}
                    onImageReturned={img => handleCarLabelPic(img)}
                    />

                    {validateForm() == false ? (
                        <View style={styles.buttonPadding}>
                            <PrimaryButton text={'Siguiente →'} color = 'gray'
                                disabled={true}>
                            </PrimaryButton>
                        </View>
                    ) : (
                        <View style={styles.buttonPadding}>
                            <PrimaryButton text={'Siguiente →'}
                                disabled={false}
                                onPress={handleRegistration}>
                            </PrimaryButton>
                        </View>
                    )}

                    <Text
                        style={styles.registerText}
                        onPress={() => navigation.goBack()}>
                        Volver
                    </Text>
                </KeyboardAvoidingView>
            </Container>
        </View >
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
        fontSize: 20,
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
    buttonPadding: {
        marginTop: 30,
        marginBottom: 10,
    },
});

export default RegisterStep3;
