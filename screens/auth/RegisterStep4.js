import { StatusBar } from 'expo-status-bar';
import React, { useState, createRef } from 'react';
import moment from 'moment';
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
    DatePickerIOSBase,
} from 'react-native';

import PrimaryButton from '../../components/auth/PrimaryButton';
import DateTimePicker from '../../components/generics/DateTimePicker';
import ImagePicker from '../../components/generics/ImagePicker';
import Container from '../../components/auth/Container';
import InputText from '../../components/auth/InputText';
import { NavigationConstants } from '../../constants/NavigationConstants';
import { uploadPhotoAndGetLink } from '../../store/util/imageRequests';

const RegisterStep4 = ({route,navigation}) => {
    // Define state variables to store user input
    const [RTVPhoto, setRTVPhoto] = useState('');
    const [INSPhoto, setINSPhoto] = useState('');
    const [expirationDateINS,setExpirationDateINS] = useState('');
    const [expirationDateREV,setExpirationDateREV] = useState('');
    const [validExpirationINS, setValidExpirationINS] = useState('');
    const [validExpirationREV,setValidExpirationREV] = useState(true); 
    const [errorMessage,setErrorMessage] = useState('');
    const { vehicleLicense, carArea, vehicleLicensePic, vehiclePropertyPic, carLabelPic } = route.params;

    // WARNING: DO NOT PUSH TO MAIN IF debugMode = true
    const [debugMode] = useState(false);

    let {values} = route.params;
    let {carValues} = route.params;

    // Function to handle registration
    const handleRegistration = () =>{
        carValues = {
            ...carValues,
            technicalReviewPhoto: RTVPhoto,           //TODO: FIREBASE
            insurancePhoto: INSPhoto,
            paperExpirationDate: expirationDateINS,
            insuranceExpirationDate: expirationDateREV
        }
        console.log("STEP 4: ");
        console.log(carValues);
        navigation.navigate(NavigationConstants.TAXI_IMAGES_SIGNUP,{values, carValues})
    }


    const handleRTVPhoto = async (img) => {
        const url = await uploadPhotoAndGetLink('RTV/'+img.fileName, img.uri);
        setRTVPhoto(url);   
    }

    const handleINSPhoto = async (img) => {
        const url = await uploadPhotoAndGetLink('INS/'+img.fileName, img.uri);
        setINSPhoto(url);
    }

    // Function to handle expiration date of INS
    const handleCheckIdExpirationDateINS = (date) => {
        setExpirationDateINS(date);
        if (date != null) {
            split_date = date.split('/');
            var today = new Date();
            today_date = new Date(today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0'));
            inputDate = new Date(split_date[0], split_date[1], split_date[2]);
            if (debugMode) { console.log("\nCurrent date:\t"+today_date + "\nInput date:\t"+inputDate); }
            if (inputDate >= today_date) {
                    if (debugMode) { console.log("\tFecha válida"); }
                    setValidExpirationINS(true);
                    setErrorMessage(false);
                } else {
                    if (debugMode) { console.log("\tFecha Inválida"); }
                    setValidExpirationINS(false);
                    setErrorMessage("en revisión técnica está expirada");
                }
        } else {
            setValidExpirationINS(false);
        }
    };

    // Function to handle expiration date of Revisión Técnica
    const handleCheckIdExpirationDateREV = (date) => {
        setExpirationDateREV(date);
        const currentDate = new Date(); // Get the current date
        if (date != null) {
            split_date = date.split('/');
            var today = new Date();
            today_date = new Date(today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0'));
            inputDate = new Date(split_date[0], split_date[1], split_date[2]);
            if (debugMode) { console.log("\nCurrent date:\t"+today_date + "\nInput date:\t"+inputDate); }
            if (inputDate >= today_date) {
                    if (debugMode) { console.log("\tFecha válida"); }
                    setValidExpirationREV(true);
                    setErrorMessage(false);
                } else {
                    if (debugMode) { console.log("\tFecha Inválida"); }
                    setValidExpirationREV(false);
                    setErrorMessage("en revisión técnica está expirada");
                }
        } else {
            setValidExpirationREV(false);
        }
    };

    const validateForm = () => {
        let validatedForm = true;
        if (!debugMode) {
            if (!validExpirationINS) {
                validatedForm = false;
            }
            if (!validExpirationREV ) {
                validatedForm = false;
            }
            if(INSPhoto == '') {
                validatedForm = false;
            }
            if(RTVPhoto == '') {
                validatedForm = false;
            }
        }
        return validatedForm;
    };
    return (
        <View style={styles.mainBody}>
            <Container>
                <KeyboardAvoidingView enabled>
                    
                    <Text
                        style={styles.RegistrationTitle}>
                        Crear cuenta 4/5
                    </Text>

                    {/* Component to pick an image */}
                    <ImagePicker filePrefix={"RTV-"} fileName={carValues.plateNumber}
                    onImageReturned={img=>handleRTVPhoto(img)}
                    placeholder='Foto de la Revisión Técnica de su vehiculo'/>

                    {/* Component to pick a date */}
                    <DateTimePicker placeholder ={"Fecha de vencimiento Revisión"}  value={expirationDateREV} 
                    type={"expirationDate"}
                        handleChange={(newValue) => handleCheckIdExpirationDateREV(newValue)}
                    ></DateTimePicker>

                    {/* Component to pick an image */}
                    <ImagePicker filePrefix={"INS-"} fileName={carValues.plateNumber}
                    onImageReturned={img=>handleINSPhoto(img)}
                    placeholder='Foto del seguro del Ins de su vehiculo'/>
                    
                    {/* Component to pick a date */}
                    <DateTimePicker placeholder ={"Fecha de vencimiento INS"}  value={expirationDateINS} 
                    type={"expirationDate"}
                        handleChange={(newValue) => handleCheckIdExpirationDateINS(newValue)}
                    ></DateTimePicker>

                    {/* Button to submit the form */}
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

                    
                    {/* Text to go back to previous screen */}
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

export default RegisterStep4;