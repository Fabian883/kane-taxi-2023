import React, { useState, createRef, useEffect, useRef } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Image,
    ScrollView,
    Dimensions,
    ActivityIndicator,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import PrimaryButton from '../../components/auth/PrimaryButton';
import InputText from '../../components/auth/InputText';
import DateTimePicker from '../../components/generics/DateTimePicker';
import ImageViewer from '../../components/generics/ImageViewer';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Header from '../../components/generics/Header';
import {Colors} from '../../styles/Colors';

import { connect } from 'react-redux';
import { userInformation, updateUserInformationAction } from '../../store/actions/menuActions';
import { changeStatusAction } from '../../store/actions/authActions';
import { NavigationConstants } from "../../constants/NavigationConstants";
import { TouchableOpacity } from 'react-native-gesture-handler';
import { uploadPhotoAndGetLink } from '../../store/util/imageRequests';

import FlashMessage, { showMessage } from 'react-native-flash-message';

const { width, height } = Dimensions.get('window');

const UserInformation = ( {navigation, doUpdate, getInformation, userId, user, doChangeStatus} ) => {
    const [changed, setChanged] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [name, setName] = useState('Nombre'); //No editable
    const [lastname, setLastname] = useState('Apellidos'); //No editable
    const [phoneNumber, setPhoneNumber] = useState('Teléfono'); // Editable
    const [validPhoneNumber, setValidPhoneNumber] = useState(''); // Editable
    const [personId, setPersonId] = useState('Número de cédula');  //No editable
    const [personIdPhotoUrl, setPersonIdPhotoUrl] = useState(''); // Editable
    const [idExpirationDate, setIdExpirationDate] = useState("Fecha vencimiento cédula"); // Editable
    const [license, setlicense] = useState('Número de licencia');  //No editable
    const [licensePhotoUrl, setlicensePhotoUrl] = useState(''); // Editable
    const [licenseExpirationDate, setLicenseExpirationDate] = useState("Fecha de vencimiento"); // Editable
    const [facePhoto, setFacePhoto] = useState(''); // Editable
    const [criminalRecordPhoto, setCriminalRecordPhoto] = useState(''); // Editable
    const [validExpirationDate, setValidExpirationDate] = useState('');
    const [loadUserInformation, setLoadUserInformation] = useState(true);
    const [informationReady, setInformationReady] = useState(false);
    const [changeStatus, setChangeStatus] = useState(false);
    const toastRef = useRef(null);


    // WARNING: DO NOT PUSH TO MAIN IF debugMode = true
    const [debugMode] = useState(true);
    const [errorMessage, setErrorMessage] = useState(false);
    
    useEffect(() => {
        //console.log("Calling user information");
        console.log(userId);
        getInformation(
            userId,
            //onSuccess
            () => {
                setInformationReady(true);
                //console.log("Loading information...");
                setLoadUserInformation(false);
                setIsLoading(false);
            },
            //onError
            () => {
                console.log("Error. User not found.");
            }
        )
    },[loadUserInformation]);

    useEffect(() => {
        //console.log("loading information...");
        console.log(user[0]);
        if(Object.keys(user).length !== 0 && informationReady){
            //console.log("loading...")
            setName(user[0].name);
            setLastname(user[0].surnames);
            setPhoneNumber(user[0].phoneNumber);
            setPersonId(user[0].userId);
            setPersonIdPhotoUrl(user[0].userPhoto);
            setIdExpirationDate(user[0].idExpirationDate);
            setlicense(user[0].license); 
            setlicensePhotoUrl(user[0].licensePhoto); 
            setLicenseExpirationDate(user[0].licenseExpirationDate); 
            setFacePhoto(user[0].profilePicture);
            setCriminalRecordPhoto(user[0].crimeSheetPhoto); 
            setInformationReady(false);
        }
    },[user, informationReady]);

    const handleSubmit = () => {
        console.log("changed: "+changed)
        if(changed){
            doUpdate(
                //body
                {
                    id: userId,
                    plateNumber: user[0].plateNumber,
                    phoneNumber: phoneNumber,
                    idExpirationDate: idExpirationDate,
                    licenseExpirationDate: licenseExpirationDate,
                    userPhoto: personIdPhotoUrl,
                    licensePhoto: licensePhotoUrl,
                    crimeSheetPhoto: criminalRecordPhoto,
                    profilePicture: facePhoto,
    
                },
                //onSuccess
                () => {
                    //navigation.navigate(NavigationConstants.HOME);
                    setChangeStatus(true);
                },
                //onError
                () => {
                    console.log("Error: Could not update.");
                    showMessage({
                        message: 'Ha ocurrido un problema intentelo de nuevo',
                        type: 'success',
                        backgroundColor: Colors.ROSA_OSCURO,
                        icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                        duration: 4000,
                        animated: true,
                    });
                    //navigation.navigate(NavigationConstants.HOME);

                }
            );
        }
    };
    useEffect(() => {
        if(changeStatus){
            doChangeStatus(
                //body
                {
                    id: userId,
                    status: 2, 
                },
                //onSuccess
                () => { 
                    console.log("Success.");
                    showMessage({
                        message: "Sus datos han sido actualizados con éxito. Ahora su cuenta se encuentra en espera de revisión.",
                        type: 'success',
                        icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                        duration: 4000,
                        animated: true,
                    });
                    closeSession();
                },
                //onError
                () => {
                    console.log("Error.");
                    showMessage({
                        message: 'Ha ocurrido un problema intentelo de nuevo',
                        type: 'success',
                        backgroundColor: Colors.ROSA_OSCURO,
                        icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                        duration: 4000,
                        animated: true,
                    });
                },
            );
        }
    },[changeStatus]);
    
    const closeSession = () => {
        console.log('Cerrando sesión');
        AsyncStorage.setItem('token', null);
        navigation.navigate(NavigationConstants.LOGIN);
    }
    const handleCheckPhoneNumber = (text) => {
        let re = /^\(?(\d{8})$/;
        //setPhoneNumber(text);
        if (re.test(text)) {
            if(debugMode) { console.log("Valid") }
            setValidPhoneNumber(true);
            setChanged(true);
            setPhoneNumber(text);
            setErrorMessage(false);
        } else {
            if(debugMode) { console.log("Invalid") }
            setValidPhoneNumber(false);
            setErrorMessage(true);
        }
    }

    const handlePersonIdImage = async (url) => {
        //const url = await uploadPhotoAndGetLink('cedula/'+image.fileName,image.uri);
        setPersonIdPhotoUrl(url);
        setChanged(true);
    }

    const handleLicenseImage = async (url) => {
        //const url = await uploadPhotoAndGetLink("licencia/" + img.fileName, img.uri);
        setlicensePhotoUrl(url);
        setChanged(true);
    }

    const handleFacePhoto = async (url) => {
        //const url = await uploadPhotoAndGetLink("facePhoto/" + img.fileName, img.uri);
        setFacePhoto(url);
        setChanged(true);
    }

    const handleCriminalRecordPhoto = async (url) => {
        //const url = await uploadPhotoAndGetLink("criminalRecord/" + img.fileName, img.uri);
        setCriminalRecordPhoto(url);
        //console.log(criminalRecordPhoto);
        setChanged(true);
    }

    const handleCheckExpirationDate = (date, type) => {
        if (date != null && date != "") {
            if(type == 1) {
                setIdExpirationDate(date);
            } else {
                setLicenseExpirationDate(date);
            }
            split_date = date.split('/');
            var today = new Date();
            today_date = new Date(today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0'));
            inputDate = new Date(split_date[0], split_date[1], split_date[2]);
            if (debugMode) { console.log("\nCurrent date:\t"+today_date + "\nInput date:\t"+inputDate); }
            if (inputDate >= today_date) {
                    if (debugMode) { console.log("\tFecha válida"); }
                    setValidExpirationDate(true);
                    setChanged(true);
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

    return (
        <View>
            <View style={styles.container}>
                <TouchableOpacity style={{marginBottom: 15}} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back-outline" size={25} color="#6F82A8" />
                </TouchableOpacity>
                <Text style={styles.title}> Información del usuario </Text>
            </View>
            {isLoading == true ? (  
                <View style={styles.loading}>
                    <ActivityIndicator size={60} color={Colors.CELESTE_PALIDO} />
                </View>
            ):(
                <>
                    <ScrollView style={styles.scrollView}>
                        <View style={styles.mainBody}>
                            <Text style={styles.fieldDescriptor}>Nombre</Text>
                            <InputText text={name} 
                                editable={false}
                                max={50}
                            ></InputText>
                            
                            <Text style={[styles.fieldDescriptor,styles.space]}>Apellidos</Text>
                            <InputText text={lastname} 
                                editable={false}
                                max={50}
                            ></InputText>
                            
                            <Text style={[styles.fieldDescriptor,styles.space]}>Número de teléfono</Text>
                            <InputText text={phoneNumber}  showEdit={true}
                                onChange={text => handleCheckPhoneNumber(text)}
                                max={8}
                            ></InputText>

                            <Text style={[styles.fieldDescriptor,styles.space]}>Número de cédula</Text>
                            <InputText text={personId} 
                                editable={false}
                                max={12}
                            ></InputText>

                            <Text style={[styles.fieldDescriptor,styles.space]}>Foto de la cédula</Text>
                            <ImageViewer placeholder='Foto de la cédula' 
                                url={personIdPhotoUrl}
                                onImageChange={url => handlePersonIdImage(url)}
                                handleType='cedula/'></ImageViewer>

                            <Text style={[styles.fieldDescriptor,styles.space]}>Fecha de expiración de la cédula</Text>
                            <DateTimePicker placeholder={idExpirationDate} value={idExpirationDate} 
                                    handleChange={(newValue) => handleCheckExpirationDate(newValue,1)}
                            ></DateTimePicker>

                            <Text style={[styles.fieldDescriptor,styles.space]}>Número de licencia</Text>
                            <InputText text={license} 
                                editable={false}
                                max={9}
                            ></InputText>

                            <Text style={[styles.fieldDescriptor,styles.space]}>Foto de la licencia</Text>
                            <ImageViewer placeholder='Foto de la licencia' 
                                url={licensePhotoUrl}
                                onImageChange={url => handleLicenseImage(url)}
                                handleType="licencia/"></ImageViewer>

                            <Text style={[styles.fieldDescriptor,styles.space]}>Fecha de expiración de la licencia</Text>
                            <DateTimePicker placeholder={licenseExpirationDate} value={licenseExpirationDate} type={"expirationDate"}
                                handleChange={(newValue) => handleCheckExpirationDate(newValue,2)}
                            ></DateTimePicker>

                            <Text style={[styles.fieldDescriptor,styles.space]}>Foto del rostro</Text>
                            <ImageViewer placeholder='Foto del rostro' 
                                url={facePhoto}
                                onImageChange={url => handleFacePhoto(url)}
                                handleType="facePhoto/"></ImageViewer>

                            <Text style={[styles.fieldDescriptor,styles.space]}>Foto de la hoja de delincuencia</Text>
                            <ImageViewer placeholder='Foto hoja de delincuencia' 
                                url={criminalRecordPhoto}
                                onImageChange={url => handleCriminalRecordPhoto(url)}
                                handleType="criminalRecord/"></ImageViewer>

                        </View>
                    </ScrollView >
                    <View style={styles.footerButton}>
                        {changed == false ? (
                                <PrimaryButton text={'Guardar cambios'}
                                    disabled={true}
                                    color = 'gray'>
                                </PrimaryButton>
                            ):(
                                <PrimaryButton text={'Guardar cambios'}
                                    disabled={false}
                                    onPress={handleSubmit}>
                                </PrimaryButton>
                            )}
                    </View>
                </>
            )}
           <FlashMessage position={'top'}/>  
        </View>
    )
}

const styles = StyleSheet.create({
    mainBody: {
        flex: 1,
        justifyContent: 'center',
        alignContent: 'center',
        padding: 30,
        marginBottom: 60,
    },
    container: {
        flexDirection: 'row', 
        justifyContent: 'space-evenly', 
        alignItems: 'center', 
        borderBottomWidth: 1, 
        borderBottomColor: '#6F82A8', 
        marginTop: 20, 
    },
    footerContainer: {
        //flex: 1,
        flexDirection: 'row', 
        justifyContent: 'space-evenly', 
        alignItems: 'center', 
        marginTop: 20, 
        //position: 'absolute',
    },
    title: {
        textAlign: 'left',
        fontSize: 22,
        color: '#6F82A8',
        fontWeight: 'bold',
        marginBottom: 20,
    },
    text: {
        color: '#6F82A8',
        fontSize: 18,
        textAlign: 'left',
        marginTop: 5,
        marginBottom: 10,
    },
    fieldDescriptor: {
        color: '#6F82A8',
        fontSize: 15,
        textAlign: 'left',
        marginTop: 10,
    },
    footerButton: {
        position: 'absolute',
        marginBottom: 20, 
        zIndex: 10,
        height: 1,
        bottom: (height * 0.15),
        width: width,
    },
    scrollView: {
        marginBottom: 50, 
    },
    loading: {
        justifyContent: 'center',
        alignContent: 'center',
        bottom: -(height * 0.40),
        width:width,
    },
});

const mapStateToProps = state => {
    return {
        userId: state.authReducer.id,
        user: state.menuReducer.user,
    };
};

const mapDispatchToProps = dispatch => {
    return {
        doUpdate: (body, successCb, errorCb) =>
            dispatch(updateUserInformationAction(body,successCb,errorCb)),
        getInformation: (userId, successCb, errorCb) =>
            dispatch(userInformation(userId,successCb,errorCb)),
        doChangeStatus: (body, successCb, errorCb) =>
            dispatch(changeStatusAction(body,successCb,errorCb)),
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(UserInformation);