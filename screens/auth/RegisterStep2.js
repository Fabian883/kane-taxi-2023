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
import InputText from '../../components/auth/InputText';
import Container from '../../components/auth/Container';
import { Alert } from 'react-native';
import DateTimePicker from '../../components/generics/DateTimePicker';
import ImagePicker from '../../components/generics/ImagePicker';
import { NavigationConstants } from "../../constants/NavigationConstants";
import { uploadPhotoAndGetLink } from '../../store/util/imageRequests';

const RegisterStep2 = ({ 
    navigation, route }) => {
    const [email, setEmail] = useState('');
    const [checkValidEmail, setCheckValidEmail] = useState(false);
    const [license, setlicense] = useState('');
    const [validLicense, setValidLicense] = useState('');
    const [licensePhoto, setlicensePhoto] = useState('');
    const [licensePhotoUrl, setlicensePhotoUrl] = useState('');
    const [licenseExpirationDate, setLicenseExpirationDate] = useState('');
    const [validExpirationDate, setValidExpirationDate] = useState('');
    const [facePhoto, setFacePhoto] = useState('');
    const [criminalRecordPhoto, setCriminalRecordPhoto] = useState('');
    const [errorMessage, setErrorMessage] = useState(false);

    // WARNING: DO NOT PUSH TO MAIN IF debugMode = true
    const [debugMode] = useState(false);

    let {values} = route.params;
    console.log(values)

    const handleCheckEmail = (text) => {
        let re = /\S+@\S+\.\S+/;
        setEmail(text);
        if(text.length > 5 ){
            if (re.test(text)) {
                if(debugMode) { console.log("Valid") }
                setCheckValidEmail(true);
                setErrorMessage(false);
            } else {
                if(debugMode) { console.log("Invalid") }
                setCheckValidEmail(false);
                setErrorMessage(true);
            }
        }else{setErrorMessage(false)}
    }
    
    const handleChecklicense = (text) => {
        let re = /^\(?(\d{9})$/;
        setlicense(text);
        if (re.test(text)) {
            if(debugMode) { console.log("Valid") }
            setValidLicense(true);
            setErrorMessage(false);
        } else {
            if(debugMode) { console.log("Invalid") }
            setValidLicense(false);
            setErrorMessage(true);
        }
    }
    
    const handleCheckLicenseExpirationDate = (date) => {
        setLicenseExpirationDate(date);
        if (date != null) {
            split_date = date.split('/');
            var today = new Date();
            today_date = new Date(today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0'));
            inputDate = new Date(split_date[0], split_date[1], split_date[2]);
            if (debugMode) { console.log("\nCurrent date:\t"+today_date + "\nInput date:\t"+inputDate); }
            if (inputDate >= today_date) {
                    if (debugMode) { console.log("\tFecha válida"); }
                    setValidExpirationDate(true);
                    setErrorMessage(false);
                } else {
                    if (debugMode) { console.log("\tFecha Inválida"); }
                    setValidExpirationDate(false);
                    setErrorMessage("en revisión técnica está expirada");
                }
        } else {
            setValidExpirationDate(false);
        }
    }
    
    const handleCheckCriminalRecordPhoto = (text) => {
        setCriminalRecordPhoto(text);
    }

    const handlelicenseImage = async (img) => {
        const url = await uploadPhotoAndGetLink("licencia/" + img.fileName, img.uri);
        setlicensePhotoUrl(url);
    }

    const handleFacePhoto = async (img) => {
        const url = await uploadPhotoAndGetLink("facePhoto/" + img.fileName, img.uri);
        setFacePhoto(url);
    }

    const handleCriminalRecordPhoto = async (img) => {
        const url = await uploadPhotoAndGetLink("criminalRecord/" + img.fileName, img.uri);
        setCriminalRecordPhoto(url);
        console.log(criminalRecordPhoto)
    }


    const handleRegistration = () => {
        
        values = {...values,
                email: email,
                license: license,
                licenseExpirationDate: licenseExpirationDate,
                licensePhoto: licensePhotoUrl,
                userPhoto: facePhoto,
                crimeSheetPhoto: criminalRecordPhoto
                }
        console.log(values);
        navigation.navigate(NavigationConstants.REGISTER3, {values:values})
    };

    const validateForm = () => {
        let validForm = true;
        if (!debugMode) {
            if(!checkValidEmail) { validForm = false; }
            if(!validLicense) { validForm = false; }
            if(licensePhotoUrl == '') { validForm = false; }
            if(!validExpirationDate) { validForm = false; }
            if(facePhoto == '') { validForm = false; }
            if(criminalRecordPhoto == '') { validForm = false; }
        }
        return validForm;
    };

    return (
        <View style={styles.mainBody}>
            <Container>
                {/* STEP 2 */}
                <KeyboardAvoidingView enabled>
                    <Text
                        style={styles.RegistrationTitle}>
                        Crear cuenta 2/5
                    </Text>
                    <InputText text={'Correo Electrónico'} type={"email"}
                        onChange={text => handleCheckEmail(text)}
                        max={50}
                    ></InputText>

                    <InputText text={'Número de licencia'} type={"license"}
                        onChange={text => handleChecklicense(text)}
                        max={9}
                    ></InputText>

                    <ImagePicker placeholder={'Foto de la licencia'} type={"licensePhoto"} filePrefix={"licencia-"} fileName={values.userId}
                        //setValue={text => handleChecklicensePhoto(text)}
                        onImageReturned={img => handlelicenseImage(img)}
                        max={50}
                    ></ImagePicker>

                    <DateTimePicker placeholder ={"Fecha de vencimiento"} value={licenseExpirationDate} type={"expirationDate"}
                        handleChange={(newValue) => handleCheckLicenseExpirationDate(newValue)}
                    ></DateTimePicker>

                    <ImagePicker placeholder={'Foto del rostro'} type={"facePhoto"} filePrefix={"facePhoto-"} fileName={values.userId}
                        //handleChange={text => handleCheckFacePhoto(text)}
                        onImageReturned={img => handleFacePhoto(img)}
                        max={50}
                    ></ImagePicker>

                    <ImagePicker placeholder={'Hoja de delincuencia'} type={"criminalRecordPhoto"} filePrefix={"criminal-record"} fileName={values.userId}
                        onImageReturned={img => handleCriminalRecordPhoto(img)}
                        max={50}
                    ></ImagePicker>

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

export default RegisterStep2;