import React, { useState, createRef, useEffect, useRef } from 'react';
import { connect } from 'react-redux';
import {
    SafeAreaView,
    StyleSheet,
    View,
    Text,
    Image,
    TextInput,
    Button,
    KeyboardAvoidingView,
    TouchableOpacity,
} from 'react-native';
import {Colors} from '../../styles/Colors';
import InputText from '../../components/auth/InputText';
import Container from '../../components/auth/Container';
import PrimaryButton from '../../components/auth/PrimaryButton';
import { NavigationConstants } from '../../constants/NavigationConstants';
import { generateOTP } from '../../store/requests/authRequests';
import { generateOTPaction } from '../../store/actions/authActions';
import FlashMessage, { showMessage } from 'react-native-flash-message';


const ForgotPasswordForm = ({ navigation, generateOTP, }) => {

    const [userEmail, setUserEmail] = useState('');
    const [validEmail, setValidEmail] = useState(false);
    const [showEmailErrorMessage, setShowEmailErrorMessage] = useState(false);
    const [flag, setFlag] = useState(false);


    const handleSubmit = () => {
        console.log('handleSubmit FP');
        console.log(userEmail);
        generateOTP(
            //body
            {
                email: userEmail,
                collection: '2',
            },
            //onSuccess
            () => {
                console.log("Success.");
                showMessage({
                    message: 'Su usuario está registrado.',
                    type: 'success',
                    icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                    duration: 4000,
                    animated: true,
                });
                setFlag(true);
                //navigation.navigate(NavigationConstants.CONFIRMATION_CODE, {userEmail: userEmail});
            },
            //onError
            () => {
                console.log("Error.");
                showMessage({
                    message: 'Su correo no está registrado.',
                    type: 'success',
                    backgroundColor: Colors.ROSA_OSCURO,
                    icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                    duration: 4000,
                    animated: true,
                });
            }
        );
    };

    //ToDo: Pedir al backend modificar los endpoints para que devuelvan el correo.
    useEffect(() => { if (flag) { navigation.navigate(NavigationConstants.CONFIRMATION_CODE, { userEmail: userEmail }); } }, [flag]);

    const handleCheckEmail = (text) => {
        let re = /\S+@\S+\.\S+/;

        setUserEmail(text);
        if (text.length > 5) {
            if (re.test(text)) {
                setValidEmail(true);
                setShowEmailErrorMessage(false);
            } else {
                setValidEmail(false);
                setShowEmailErrorMessage(true);
            }
        } else {
            setValidEmail(false);
            setShowEmailErrorMessage(false);
        }
    }

    return (
        <>
            <Container>
                <KeyboardAvoidingView enabled>
                    <Text style={styles.titleText}>Recuperar contraseña</Text>
                    <InputText
                        text={'Correo electrónico'}
                        type={"default"}
                        onChange={text => handleCheckEmail(text)}
                        max={50}
                    />
                    {showEmailErrorMessage ? <Text style={styles.textFailed}>Formato de correo inválido</Text> : <Text></Text>}

                    {validEmail == false ? (
                        <PrimaryButton text={'Enviar'}
                            disabled={true}
                            color='gray'>
                        </PrimaryButton>
                    ) : (
                        <PrimaryButton text={'Enviar'}
                            disabled={false}
                            onPress={handleSubmit}>
                        </PrimaryButton>
                    )}

                    <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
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
    textFailed: {
        alignSelf: 'flex-end',
        color: '#fa615c'
    }
});

const mapStateToProps = state => {
    return {
        name: state.authReducer.name,
    };
};

const mapDispatchToProps = dispatch => {
    return {
        generateOTP: (body, successCb, errorCb) =>
            dispatch(generateOTPaction(body, successCb, errorCb)),
    };
};


export default connect(mapStateToProps, mapDispatchToProps)(ForgotPasswordForm);