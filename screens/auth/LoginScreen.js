//import { StatusBar } from 'expo-status-bar';
import React, { useState, createRef, useEffect } from 'react';
import { connect } from 'react-redux';
import { login } from '../../store/actions/authActions';
import { NavigationConstants } from "../../constants/NavigationConstants";
import {
    StyleSheet,
    View,
    Text,
    Image,
    KeyboardAvoidingView,
    TouchableOpacity,
    Alert
} from 'react-native';
import { Colors } from '../../styles/Colors';
import PrimaryButton from '../../components/auth/PrimaryButton';
import InputText from '../../components/auth/InputText';
import Container from '../../components/auth/Container';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FlashMessage, { showMessage } from 'react-native-flash-message';

const LoginScreen = ({
    navigation,
    doLogin, status }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [seePassword, setSeePassword] = useState(true);
    const [validEmail, setValidEmail] = useState(false);
    const [showEmailErrorMessage, setShowEmailErrorMessage] = useState(false);
    const [validPassword, setValidPassword] = useState(false);
    const [showPasswordErrorMessage, setShowPasswordErrorMessage] = useState(false);
    const [passwordErrorMessage, setPasswordErrorMessage] = useState(false);
    const [login, setLogin] = useState(false);


    const handleCheckEmail = (text) => {
        let re = /\S+@\S+\.\S+/;

        setEmail(text);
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

    const handleCheckPassword = (text) => {
        setPassword(text);

        if (text.length > 0) {
            const isValidLength = /^.{8,16}$/;
            const isNonWhiteSpace = /^\S*$/;
            if (!isValidLength.test(text)) {
                setValidPassword(false);
                setShowPasswordErrorMessage(true);
                setPasswordErrorMessage('La contraseña debe tener entre 8 y 16 caracteres');
            } else if (!isNonWhiteSpace.test(text)) {
                setValidPassword(false);
                setShowPasswordErrorMessage(true);
                setPasswordErrorMessage('La contraseña no debe tener espacios en blanco');
            } else {
                setValidPassword(true);
                setShowPasswordErrorMessage(false);
            }
        } else {
            setValidPassword(false);
            setShowPasswordErrorMessage(false)
        }

    }

    useEffect(() => {
        if (login) {
            setLogin(false);

            //console.log("login before home "+login)
            console.log("First login. " + status)
            if (status == 3) { // Primer login
                navigation.navigate(NavigationConstants.CHANGE_PASSWORD, { userEmail: email });
                status = 2;
            } else {
                if (status == 1) {
                    navigation.navigate(NavigationConstants.HOME);
                } else {
                    navigation.navigate(NavigationConstants.STANDBYLOGIN);
                }
            }
        }
    }, [login]);
    const handleLogin = async () => {
        let token = await AsyncStorage.getItem('FCMToken');
        doLogin(
            //body
            {
                email: email,//"prueba2345@prueba.com",
                password: password,//"hola1234"
                FCMToken: token, //FCM TOKEN
            },
            //onSuccess
            () => {
                //navigation.navigate(NavigationConstants.HOME);
                setLogin(true);
            },
            //onError
            () => {
                showMessage({
                    message: 'Ha ocurrido un problema intentelo de nuevo',
                    type: 'success',
                    backgroundColor: Colors.ROSA_OSCURO,
                    icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                    duration: 4000,
                    animated: true,
                });
            }
        );
    };

    return (
        <>
            <Container>
                <KeyboardAvoidingView enabled>
                    <View style={{ alignItems: 'center' }}>
                        <Image style={styles.logo}
                            source={require('../../assets/kane-logo.png')}
                        />
                    </View>
                    <Text style={styles.kaneTitle}>Kãnè Taxi</Text>

                    <InputText text={'Correo electrónico'} type={"email-address"}
                        onChange={text => handleCheckEmail(text)}
                        max={50}
                    ></InputText>

                    {showEmailErrorMessage ? <Text style={styles.textFailed}>Formato de correo inválido</Text> : <Text></Text>}

                    <InputText text={'Contraseña'} type={"default"}
                        value={password}
                        hidden={seePassword}
                        onChange={text => handleCheckPassword(text)}
                        max={16}
                    >
                        <TouchableOpacity
                            style={styles.wrapperIcon}
                            onPress={() => setSeePassword(!seePassword)}>
                            <Image source={seePassword ? require('../../assets/Eye.png') : require('../../assets/EyeActive.png')} style={styles.icon} />
                        </TouchableOpacity>
                    </InputText>
                    {showPasswordErrorMessage ? <Text style={styles.textFailed}>{passwordErrorMessage}</Text> : <Text></Text>}

                    <Text
                        style={styles.forgotPasswordText}
                        onPress={() => navigation.navigate(NavigationConstants.FORGOT_PASSWORD)}>
                        Olvidé mi contraseña
                    </Text>

                    {validEmail == false || validPassword == false ? (
                        <View style={styles.buttonPadding}>
                            <PrimaryButton text={'Iniciar Sesión'}
                                disabled={true}
                                color='gray'>
                            </PrimaryButton>
                        </View>
                    ) : (
                        <View style={styles.buttonPadding}>
                            <PrimaryButton text={'Iniciar Sesión'}
                                disabled={false}
                                onPress={handleLogin}>
                            </PrimaryButton>
                        </View>
                    )}

                    <Text
                        style={styles.registerText}
                        onPress={() => navigation.navigate(NavigationConstants.REGISTER1)}>
                        Registrarse
                    </Text>

                </KeyboardAvoidingView>
            </Container >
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
    logo: {
        width: '50%',
        height: 145,
        resizeMode: 'contain',
        margin: 10,
    },
    kaneTitle: {
        fontSize: 40,
        textAlign: 'center',
        color: '#6F82A8',
        fontWeight: 'bold',
    },
    forgotPasswordText: {
        textAlign: 'center',
        alignSelf: 'flex-start',
        fontSize: 17,
        color: '#6F82A8',
        marginTop: 10,
    },
    registerText: {
        textAlign: 'center',
        fontSize: 17,
        alignSelf: 'center',
        color: '#6F82A8',
        margin: 10,
    },
    textFailed: {
        alignSelf: 'flex-end',
        color: '#fa615c'
    },
    wrapperIcon: {
        position: 'absolute',
        right: 0,
        paddingEnd: 12,
        paddingTop: 28,
    },
    icon: {
        width: 30,
        height: 24,
    },
    buttonPadding: {
        marginTop: 30,
        marginBottom: 10,
    },
});

const mapStateToProps = state => {
    return {
        status: state.authReducer.status,
    };
};

const mapDispatchToProps = dispatch => {
    return {
        doLogin: (body, successCb, errorCb) =>
            dispatch(login(body, successCb, errorCb)),
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(LoginScreen);