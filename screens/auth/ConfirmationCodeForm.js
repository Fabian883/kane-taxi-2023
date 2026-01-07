import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import {
    SafeAreaView,
    StyleSheet,
    View,
    Text,
    Image,
    TextInput,
    KeyboardAvoidingView,
    Button,
    TouchableOpacity,
} from 'react-native';
import InputText from '../../components/auth/InputText';
import PrimaryButton from '../../components/auth/PrimaryButton';
import Container from '../../components/auth/Container';
import { NavigationConstants } from '../../constants/NavigationConstants';
import { verifyOTP } from '../../store/requests/authRequests';
import { verifyOTPaction } from '../../store/actions/authActions';
import { Colors } from '../../styles/Colors';
import FlashMessage, { showMessage } from 'react-native-flash-message';

const ConfirmationCodeForm = ({ navigation, route, verifyOTP, }) => {

    const [confirmationCode, setConfirmationCode] = useState('');
    const [flag, setFlag] = useState(false);

    const handleSubmit = () => {
        //console.log("\nCONFIRMATION CODE FORM SUCCESS...")
        if (!(confirmationCode === '')) {
            verifyOTP(
                //body
                {
                    email: route.params.userEmail,
                    otp: confirmationCode,
                    collection: '2',
                },
                //onSuccess
                () => {
                    console.log("Success.");
                    setFlag(true);
                    //navigation.navigate(NavigationConstants.CHANGE_PASSWORD, {userEmail: route.params.userEmail, firstLogin: false});
                },
                //onError
                () => {
                    console.log("Error.");
                    showMessage({
                        message: 'El código ingresado no coincide con el que se envió por correo.',
                        type: 'success',
                        backgroundColor: Colors.ROSA_OSCURO,
                        icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                        duration: 4000,
                        animated: true,
                    });
                }
            );
        } else {
            showMessage({
                message: 'Debe ingresar un código para validarlo',
                type: 'success',
                backgroundColor: Colors.ROSA_PALO,
                icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                duration: 4000,
                animated: true,
            });
        }
    };

    //ToDo: Pedir al backend modificar los endpoints para que devuelvan el correo.
    useEffect(() => { if (flag) { navigation.navigate(NavigationConstants.CHANGE_PASSWORD, { userEmail: route.params.userEmail }); } }, [flag]);

    return (
        <>
            <Container>
                <KeyboardAvoidingView enabled>
                    <Text style={styles.titleText}>Código de verificación</Text>
                    <Text style={styles.text}>Ingrese el código de verificación enviado a su correo electrónico</Text>
                    <InputText
                        text={'Código de verificación'}
                        type={"default"}
                        onChange={(ConfirmationCode) =>
                            setConfirmationCode(ConfirmationCode)
                        }
                    />
                    <PrimaryButton text={'Verificar'}
                        onPress={handleSubmit}
                    >
                    </PrimaryButton>

                    <TouchableOpacity style={styles.back}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.back}>Volver</Text>
                    </TouchableOpacity>
                </KeyboardAvoidingView>
            </Container>
            <FlashMessage position={'top'}/>  
        </>

    );
}

const styles = StyleSheet.create({
    main: {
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
    titleText: {
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 32,
        alignSelf: 'center',
        color: '#6F82A8',
        margin: 10,
    },
    back: {
        textAlign: 'center',
        alignSelf: 'center',
        fontSize: 17,
        color: '#6F82A8',
        marginBottom: 5,
    },
    text: {
        fontSize: 15,
        textAlign: 'center',
        marginTop: 10,
        marginBottom: 10,
    },
});

const mapStateToProps = state => {
    return {
        name: state.authReducer.name,
    };
};

const mapDispatchToProps = dispatch => {
    return {
        verifyOTP: (body, successCb, errorCb) =>
            dispatch(verifyOTPaction(body, successCb, errorCb)),
    };
};


export default connect(mapStateToProps, mapDispatchToProps)(ConfirmationCodeForm);