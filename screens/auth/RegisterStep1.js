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
import { ReactNativeFirebase } from '@react-native-firebase/app';
import storage from '@react-native-firebase/storage';
import { NavigationConstants } from "../../constants/NavigationConstants";
import { uploadPhotoAndGetLink } from '../../store/util/imageRequests';

const RegisterStep1 = ({ 
    navigation, }) => {
    const [name, setName] = useState('');
    const [lastname, setLastname] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [validPhoneNumber, setValidPhoneNumber] = useState('');
    const [personId, setPersonId] = useState('');
    const [validPersonId, setValidPersonId] = useState('');
    const [personIdPhotoUrl, setPersonIdPhotoUrl] = useState('');
    const [expirationDate, setExpirationDate] = useState('');
    const [validExpirationDate, setValidExpirationDate] = useState('');
    const [errorMessage, setErrorMessage] = useState(false);

    
    // WARNING: DO NOT PUSH TO MAIN IF debugMode = true
    const [debugMode] = useState(false);

    const handleCheckName = (text) => {
        setName(text);
    }
    
    const handleCheckLastName = (text) => {
        setLastname(text);
    }
    
    const handleCheckPhoneNumber = (text) => {
        let re = /^\(?(\d{8})$/;
        setPhoneNumber(text);
        if (re.test(text)) {
            if(debugMode) { console.log("Valid") }
            setValidPhoneNumber(true);
            setErrorMessage(false);
        } else {
            if(debugMode) { console.log("Invalid") }
            setValidPhoneNumber(false);
            setErrorMessage(true);
        }
    }
    
    const handleCheckPersonId = (text) => {
        let re1 = /^\(?(\d{9})$/;
        let re2 = /^\(?(\d{12})$/;
        setPersonId(text);
        if (re1.test(text) || re2.test(text)) {
            if(debugMode) { console.log("Valid") }
            setValidPersonId(true);
            setErrorMessage(false);
        } else {
            if(debugMode) { console.log("Invalid") }
            setValidPersonId(false);
            setErrorMessage(true);
        }
    }

    const handlePersonIdImage = async (image) => {
        const url = await uploadPhotoAndGetLink('cedula/'+image.fileName,image.uri);
        setPersonIdPhotoUrl(url);
    }
    
    const handleCheckIdExpirationDate = (date) => {
        setExpirationDate(date);
        split_date = date.split('/');
        var today = new Date();
        today_date = new Date(today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0'));
        if (date != null) {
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

    const handleRegistration = () => {
        let values = {
            name: name,
            surnames: lastname,
            phoneNumber: phoneNumber,
            userId: personId,
            //userPhoto: personIdPhotoUrl,
            idExpirationDate: expirationDate,
        };
        navigation.navigate(NavigationConstants.REGISTER2, {values:values});
    };

    const validateForm = () => {
        let validForm = true;
        if (!debugMode) {
            if(name == '') { validForm = false; }
            if(lastname == '') { validForm = false; }
            if(!validPhoneNumber) { validForm = false; }
            if(!validPersonId) { validForm = false; }
            if(personIdPhotoUrl == '') { validForm = false; }
            if(!validExpirationDate) { validForm = false; }
        }
        return validForm;
    };

    return (
        
        <View style={styles.mainBody}>
            <Container>
                {/* STEP 1 */}
                <KeyboardAvoidingView enabled>
                    <Text
                        style={styles.RegistrationTitle}>
                        Crear cuenta 1/5
                    </Text>
                    <InputText text={'Nombre'} type={"name"}
                        onChange={text => handleCheckName(text)}
                        max={50}
                    ></InputText>

                    <InputText text={'Apellidos'} type={"lastname"}
                        onChange={text => handleCheckLastName(text)}
                        max={50}
                    ></InputText>

                    <InputText text={'Teléfono'} type={"phoneNumber"}
                        onChange={text => handleCheckPhoneNumber(text)}
                        max={8}
                    ></InputText>
                    
                    <InputText text={'Cédula de identificación'} type={"personId"}
                        onChange={text => handleCheckPersonId(text)}
                        max={12}
                    ></InputText>

                    <ImagePicker placeholder={'Foto de la cédula'} type={"personIdPhoto"} filePrefix={"cedula-"} fileName={personId}
                        //onChange={text => handleCheckPersonIdPhoto(text)}
                        onImageReturned={img => handlePersonIdImage(img) }
                        max={50}
                    ></ImagePicker>

                    <DateTimePicker placeholder ={"Fecha de vencimiento"}  value={expirationDate} type={"expirationDate"}
                        handleChange={(newValue) => handleCheckIdExpirationDate(newValue)}
                    ></DateTimePicker>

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
                        onPress={() => navigation.navigate(NavigationConstants.LOGIN)}>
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

export default RegisterStep1;