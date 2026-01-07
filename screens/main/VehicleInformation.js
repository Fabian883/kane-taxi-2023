import React, { useState, createRef, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Image,
    TouchableOpacity,
    ScrollView,
    Dimensions,
    ActivityIndicator,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { connect } from 'react-redux';
import PrimaryButton from '../../components/auth/PrimaryButton';
import InputText from '../../components/auth/InputText';
import DateTimePicker from '../../components/generics/DateTimePicker';
import ImageViewer from '../../components/generics/ImageViewer';
import Header from '../../components/generics/Header';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { vehicleInformation, updateVehicleInformationAction } from '../../store/actions/menuActions';
import { changeStatusAction } from '../../store/actions/authActions';
import { NavigationConstants } from "../../constants/NavigationConstants";
import {Colors} from '../../styles/Colors';
import FlashMessage, { showMessage } from 'react-native-flash-message';

const { width, height } = Dimensions.get('window');

const VehicleInformation = ({navigation, getInformation, doUpdate, userId, taxiId, taxi, doChangeStatus}) => {
    const [changed, setChanged] = useState(false);
    const [plate, setPlate] = useState('Placa del vehículo');
    const [validPlate, setValidPlate] = useState(true);
    const [area, setArea] = useState('Área del vehículo');
    const [validCarArea, setValidCarArea] = useState(true);
    const [platePic, setPlatePic] = useState('');
    const [vehiclePropertyPic, setVehiclePropertyPic] = useState('');
    const [carLabelPic, setCarLabelPic] = useState(''); //marchamo
    const [RTVPhoto, setRTVPhoto] = useState('');
    const [INSPhoto, setINSPhoto] = useState('');
    const [expirationDateINS, setExpirationDateINS] = useState('');
    const [expirationDateREV, setExpirationDateREV] = useState('');
    const [validExpirationINS, setValidExpirationINS] = useState(true);
    const [validExpirationREV, setValidExpirationREV] = useState(true);
    const [CarFrontSidePhoto, setCarFrontSidePhoto] = useState('');
    const [CarLeftSidePhoto, setCarLeftSidePhoto] = useState('');
    const [CarRightSidePhoto, setCarRightSidePhoto] = useState('');
    const [CarBackSidePhoto, setCarBackSidePhoto] = useState('');
    const [taxiData, setTaxiData] = useState({});
    
    const [errorMessage,setErrorMessage] = useState('');
    const [loadVehicleInformation, setLoadVehicleInformation] = useState(true);
    const [informationReady, setInformationReady] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [changeStatus, setChangeStatus] = useState(false);

    // WARNING: DO NOT PUSH TO MAIN IF debugMode = true
    const [debugMode] = useState(false);

    useEffect(() => {
        console.log("Calling vehicle information");
        console.log(taxiId);
        getInformation(
            taxiId,
            //onSuccess
            () => {
                setInformationReady(true);
                setLoadVehicleInformation(false);
                setIsLoading(false);
            },
            //onError
            () => {
                console.log("Error. Taxi not found.");
            }
        )
    },[loadVehicleInformation]);

    useEffect(() => {
        if(Object.keys(taxi).length !== 0 && informationReady){
            console.log("loading...")
            handleChange("id",taxiId);
            setPlate(taxi[0].plateNumber);
            setArea(taxi[0].area);
            setPlatePic(taxi[0].vehiclePlatePhoto);
            setVehiclePropertyPic(taxi[0].propertyTitlePhoto);
            setCarLabelPic(taxi[0].marchamoPhoto); //marchamo
            setRTVPhoto(taxi[0].technicalReviewPhoto);
            setINSPhoto(taxi[0].insurancePhoto);
            setExpirationDateINS(taxi[0].insuranceExpirationDate);
            setExpirationDateREV(taxi[0].paperExpirationDate);
            setCarFrontSidePhoto(taxi[0].taxiFrontPhoto);
            setCarLeftSidePhoto(taxi[0].taxiLeftPhoto);
            setCarRightSidePhoto(taxi[0].taxiRightPhoto);
            setCarBackSidePhoto(taxi[0].taxiBackPhoto);
            setInformationReady(false);
        }
    },[taxi, informationReady]);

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
                        message: ' Sus datos han sido actualizados con éxito. Ahora su cuenta se encuentra en espera de revisión.',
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
                        message: 'Ha ocurrido un error. Intentelo nuevamente.',
                        type: 'success',
                        backgroundColor: ROSA_OSCURO,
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

    const handleSaveChanges = () => {
        console.log("Changed: "+changed);
        console.log("Valid: "+validForm());
        if(changed && validForm()){
            console.log(taxiData);
            // console.log("id "+taxiId);
            // console.log("plateNumber "+plate);
            // console.log("area "+area);
            // console.log("paperExpirationDate "+expirationDateREV);
            // console.log("insuranceExpirationDate "+expirationDateINS);
            // console.log("vehiclePlatePhoto "+platePic);
            // console.log("propertyTitlePhoto "+vehiclePropertyPic);
            // console.log("marchamoPhoto "+carLabelPic);
            // console.log("technicalReviewPhoto "+RTVPhoto);
            // console.log("insurancePhoto "+INSPhoto);
            // console.log("taxiFrontPhoto "+CarFrontSidePhoto);
            // console.log("taxiBackPhoto "+CarBackSidePhoto);
            // console.log("taxiRighPhoto "+CarRightSidePhoto);
            // console.log("taxiLeftPhoto "+CarLeftSidePhoto);
            doUpdate(
                //body
                taxiData,
                //onSuccess
                () => {
                    setChangeStatus(true);
                    showMessage({
                        message: 'Sus datos han sido actualizados con éxito. Ahora su cuenta se encuentra en espera de revisión.',
                        type: 'success',
                        icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                        duration: 4000,
                        animated: true,
                    });
                },
                //onError
                () => {
                    console.log("Error: Could not update.");
                    navigation.navigate(NavigationConstants.HOME);
                    showMessage({
                        message: 'Ha ocurrido un error. Intentelo nuevamente.',
                        type: 'success',
                        backgroundColor: ROSA_OSCURO,
                        icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                        duration: 4000,
                        animated: true,
                    });
                }
            );
        }
    };

    const handleChange = (id, value) => {
        setTaxiData({...taxiData,[id]:value});
    };

    const handleFrontPhoto = async (url) => {
        //const url = await uploadPhotoAndGetLink('taxiFront/' + img.fileName, img.uri);
        setCarFrontSidePhoto(url);
        console.log("Car front side -> "+CarFrontSidePhoto);
        setChanged(true);
        handleChange("taxiFrontPhoto",url);
    }

    const handleLeftPhoto = async (url) => {
        //const url = await uploadPhotoAndGetLink('taxiLeft/' + img.fileName, img.uri);
        setCarLeftSidePhoto(url);
        console.log("Car left side -> "+CarLeftSidePhoto);
        setChanged(true);
        handleChange("taxiLeftPhoto",url);
    }

    const handleRightPhoto = async (url) => {
        //const url = await uploadPhotoAndGetLink('taxiRight/' + img.fileName, img.uri);
        setCarRightSidePhoto(url);
        console.log("Car right side -> "+CarRightSidePhoto);
        setChanged(true);
        handleChange("taxiRightPhoto",url);
    }

    const handleBackPhoto = async (url) => {
        //const url = await uploadPhotoAndGetLink('taxiBack/' + img.fileName, img.uri);
        setCarBackSidePhoto(url);
        console.log("Car back side -> "+CarBackSidePhoto);
        setChanged(true);
        handleChange("taxiBackPhoto",url);
    }

    const handleRTVPhoto = async (url) => {
        //const url = await uploadPhotoAndGetLink('RTV/' + img.fileName, img.uri);
        setRTVPhoto(url);
        console.log("RTV -> "+RTVPhoto);
        setChanged(true);
        handleChange("technicalReviewPhoto",url);
    }

    const handleINSPhoto = async (url) => {
        //const url = await uploadPhotoAndGetLink('INS/' + img.fileName, img.uri);
        setINSPhoto(url);
        console.log("INS -> "+INSPhoto);
        setChanged(true);
        handleChange("insurancePhoto",url);
    }

    const handlePropertyTitlePic = async (url) => {
        //const url = await uploadPhotoAndGetLink('tituloPropiedad/' + img.fileName, img.uri);
        setVehiclePropertyPic(url);
        console.log("VehiclePropertyPic -> "+vehiclePropertyPic);
        setChanged(true);
        handleChange("propertyTitlePhoto",url);
    }

    const handlePlatePic = async (url) => {
        //const url = await uploadPhotoAndGetLink('plateNumber/' + image.fileName, image.uri);
        setPlatePic(url);
        console.log("PlatePic -> "+url);
        console.log("setPlatePic -> "+platePic);
        setChanged(true);
        handleChange("vehiclePlatePhoto",url);
    }

    const handleCarLabelPic = async (url) => {
        //const url = await uploadPhotoAndGetLink('marchamo/' + image.fileName, image.uri);
        setCarLabelPic(url);
        console.log("Marchamo -> "+carLabelPic);
        setChanged(true);
        handleChange("marchamoPhoto",url);
    }

    // Function to handle changes in vehicle license input
    const handleCheckPlate = (text) => {
        let re = /^([A-Z]{3}\d{3})$|^\d{6}$/;

        // Eliminar símbolos y convertir letras minúsculas a mayúsculas
        text = text.replace(/[^A-Za-z0-9]/g, '').toUpperCase();

        if (re.test(text)) {
            if (debugMode) {
            console.log("Placa válida");
            }
            setPlate(text);
            setChanged(true);
            setValidPlate(true);
            handleChange("plateNumber", text);
            setErrorMessage(false);
        } else {
            if (debugMode) {
            console.log("Placa inválida");
            setPlate('');
            }
            setValidPlate(false);
            setErrorMessage("La placa no tiene el formato correcto");
        }
    }

    // Function to handle changes in car area input
    const handleCheckArea = (text) => {
        let validAreas = ["San José", "San José ", "Alajuela", "Alajuela ", "Cartago", "Cartago ", "Heredia",
            "Heredia ", "Guanacaste", "Guanacaste ", "Puntarenas", "Puntarenas ", "Limón", "Limón "];
        if (validAreas.includes(text)) {
            setArea(text);
            setChanged(true);
            if (debugMode) {
                console.log("Área válida");
            }
            setValidCarArea(true);
            setErrorMessage(false);
            handleChange("area",text);
        } else {
            if (debugMode) {
                console.log("Área inválida");
            }
            setValidCarArea(false);
            setErrorMessage("El area del vehiculo no es correcta");
        }
    }

    const handleCheckIdExpirationDateINS = (date) => {
        if (date != null) {
            setChanged(true);
            split_date = date.split('/');
            var today = new Date();
            today_date = new Date(today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0'));
            inputDate = new Date(split_date[0], split_date[1], split_date[2]);
            if (debugMode) { console.log("\nCurrent date:\t" + today_date + "\nInput date:\t" + inputDate); }
            if (inputDate >= today_date) {
                if (debugMode) { console.log("\tFecha válida"); }
                setExpirationDateINS(date);
                setValidExpirationINS(true);
                setErrorMessage(false);
                handleChange("insuranceExpirationDate",date);
            } else {
                if (debugMode) { console.log("\tFecha Inválida"); }
                setValidExpirationINS(false);
                setErrorMessage("en revisión técnica está expirada");
            }
        } else {
            setValidExpirationINS(false);
            setExpirationDateINS('');
        }
    };

    // Function to handle expiration date of Revisión Técnica
    const handleCheckIdExpirationDateREV = (date) => {
        if (date != null) {
            setChanged(true);
            split_date = date.split('/');
            var today = new Date();
            today_date = new Date(today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0'));
            inputDate = new Date(split_date[0], split_date[1], split_date[2]);
            if (inputDate >= today_date) {
                if (debugMode) { console.log("\tFecha válida"); }
                setExpirationDateREV(date);
                setValidExpirationREV(true);
                setErrorMessage(false);
                handleChange("paperExpirationDate",date);
            } else {
                if (debugMode) { console.log("\tFecha Inválida"); }
                setValidExpirationREV(false);
                setErrorMessage("en revisión técnica está expirada");
            }
        } else {
            setValidExpirationREV(false);
            setExpirationDateREV('');
        }
    };

    const validForm = () => {
        let isValidForm = true;
        if(!validExpirationINS){ isValidForm = false;}
        if(!validExpirationREV){ isValidForm = false;}
        if(!validCarArea){ isValidForm = false;}
        if(!validPlate){ isValidForm = false;}
        return isValidForm;
    };

    return (
        <View>
            <View style={styles.container}>
                <TouchableOpacity style={{ marginBottom: 10 }} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back-outline" size={25} color="#6F82A8" />
                </TouchableOpacity>
                <Text style={styles.title}> Información del vehículo </Text>
            </View>
            {isLoading == true ? (  
                <View style={styles.loading}>
                    <ActivityIndicator size={60} color={Colors.CELESTE_PALIDO} />
                </View>
            ):(
                <>
                    <ScrollView style={styles.scrollView}>
                        <View style={styles.mainBody}>
                            <Text style={styles.fieldDescriptor}>Placa del vehículo</Text>
                            <InputText
                                text={plate}
                                showEdit={true}
                                max={6}
                                onChange={text => { handleCheckPlate(text) }}
                            />

                            <Text style={styles.fieldDescriptor}>Área del vehículo</Text>
                            <InputText
                                text={area}
                                showEdit={true}
                                max={20}
                                onChange={text => { handleCheckArea(text) }}
                            />

                            <Text style={styles.fieldDescriptor}>Foto de la placa</Text>
                            <ImageViewer placeholder='Foto de la placa' 
                                url={platePic}
                                onImageChange={url => handlePlatePic(url)}
                                handleType='plateNumber/'></ImageViewer>

                            <Text style={styles.fieldDescriptor}>Foto del titulo de propiedad</Text>
                            <ImageViewer placeholder='Foto del titulo de propiedad' 
                                url={vehiclePropertyPic}
                                onImageChange={url => handlePropertyTitlePic(url)}
                                handleType='tituloPropiedad/'></ImageViewer>

                            <Text style={styles.fieldDescriptor}>Foto del marchamo</Text>
                            <ImageViewer placeholder='Foto del marchamo' 
                                url={carLabelPic}
                                onImageChange={url => handleCarLabelPic(url)}
                                handleType='marchamo/'></ImageViewer>

                            <Text style={styles.fieldDescriptor}>Foto de la Revisión Técnica</Text>
                            <ImageViewer placeholder='Foto de la Revisión Técnica' 
                                url={RTVPhoto}
                                onImageChange={url => handleRTVPhoto(url)}
                                handleType='RTV/'></ImageViewer>


                            <Text style={styles.fieldDescriptor}>Fecha de vencimiento Revisión</Text>
                            {/* Component to pick a date */}
                            <DateTimePicker placeholder={expirationDateREV}
                                type={"expirationDate"}
                                handleChange={(newValue) => handleCheckIdExpirationDateREV(newValue)}
                            ></DateTimePicker>

                            <Text style={styles.fieldDescriptor}>Foto del seguro del seguro</Text>
                            {/* Component to pick an image */}
                            <ImageViewer placeholder='Foto del seguro del INS' 
                                url={INSPhoto}
                                onImageChange={url => handleINSPhoto(url)}
                                handleType='INS/'></ImageViewer>


                            <Text style={styles.fieldDescriptor}>Fecha de vencimiento del seguro</Text>
                            {/* Component to pick a date */}
                            <DateTimePicker placeholder={expirationDateINS}
                                type={"expirationDate"}
                                handleChange={(newValue) => handleCheckIdExpirationDateINS(newValue)}
                            ></DateTimePicker>


                            <View style={styles.container}>
                                <Text style={styles.text}>Fotos del vehículo</Text>
                            </View>


                            <Text style={styles.fieldDescriptor}>Foto de la parte frontal</Text>
                            <ImageViewer placeholder='Foto de la parte frontal' 
                                url={CarFrontSidePhoto}
                                onImageChange={url => handleFrontPhoto(url)}
                                handleType='taxiFront/'></ImageViewer>

                            <Text style={styles.fieldDescriptor}>Foto de la parte izquierda</Text>
                            <ImageViewer placeholder='Foto de la parte izquierda' 
                                url={CarLeftSidePhoto}
                                onImageChange={url => handleLeftPhoto(url)}
                                handleType='taxiLeft/'></ImageViewer>

                            <Text style={styles.fieldDescriptor}>Foto de la parte derecha</Text>
                            <ImageViewer placeholder='Foto de la parte derecha' 
                                url={CarRightSidePhoto}
                                onImageChange={url => handleRightPhoto(url)}
                                handleType='taxiRight/'></ImageViewer>

                            <Text style={styles.fieldDescriptor}>Foto de la parte trasera</Text>
                            <ImageViewer placeholder='Foto de la parte trasera' 
                                url={CarBackSidePhoto}
                                onImageChange={url => handleBackPhoto(url)}
                                handleType='taxiBack/'></ImageViewer>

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
                                    onPress={handleSaveChanges}>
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
    title: {
        textAlign: 'left',
        fontSize: 22,
        color: '#6F82A8',
        fontWeight: 'bold',
        marginBottom: 15,
    },
    text: {
        color: '#6F82A8',
        fontSize: 18,
        textAlign: 'left',
        marginBottom: 5,
    },
    fieldDescriptor: {
        color: '#6F82A8',
        fontSize: 15,
        textAlign: 'left',
        marginTop: 10,
    },
    footerContainer: {
        //flex: 1,
        flexDirection: 'row', 
        justifyContent: 'space-evenly', 
        alignItems: 'center', 
        marginTop: 20, 
        //position: 'absolute',
    },
    footerButton: {
        position: 'absolute',
        marginBottom: 20, 
        zIndex: 9,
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
        taxiId: state.authReducer.taxiId,
        taxi: state.menuReducer.taxi,
    };
};

const mapDispatchToProps = dispatch => {
    return {
        doUpdate: (body, successCb, errorCb) =>
            dispatch(updateVehicleInformationAction(body,successCb,errorCb)),
        getInformation: (taxiId, successCb, errorCb) =>
            dispatch(vehicleInformation(taxiId,successCb,errorCb)),
        doChangeStatus: (body, successCb, errorCb) =>
            dispatch(changeStatusAction(body,successCb,errorCb)),
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(VehicleInformation);