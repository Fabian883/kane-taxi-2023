import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import {
    StyleSheet,
    View,
    Text,
    Image,
    KeyboardAvoidingView,
    TouchableOpacity
} from 'react-native';
import PrimaryButton from '../../components/auth/PrimaryButton';
import Container from '../../components/auth/Container';
import { NavigationConstants } from '../../constants/NavigationConstants';
import InputText from '../../components/auth/InputText';
import { changePasswordAction, changeStatusAction } from '../../store/actions/authActions';
import { Colors } from '../../styles/Colors';
import FlashMessage, { showMessage } from 'react-native-flash-message';

const ChangePasswordForm = ({ navigation, route, changePassword, changeStatus, status, userId }) => {

    const [password, setPassword] = useState('');
    const [seePassword, setSeePassword] = useState(true);
    const [confirmPassword, setConfirmPassword] = useState('');
    const [seeConfirmPassword, setSeeConfirmPassword] = useState(true);
    const [validPassword, setValidPassword] = useState(false);
    const [firstLogin, setFirstLogin] = useState(false);
    const handleSubmit = () => {
        valid = checkPasswordValidity(password);
        if (valid != null) {
            showMessage({
                message: 'La contraseña es inválida.',
                type: 'success',
                backgroundColor: Colors.CELESTE_PALIDO,
                icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                duration: 4000,
                animated: true,
            });

        } else {
            if (comparePasswords(confirmPassword)) {
                //console.log("status: "+status)
                changePassword(
                    //body
                    {
                        email: route.params.userEmail,
                        password: password,
                        collection: '2',
                    },
                    //onSuccess
                    () => {
                        if (status == 3) {
                            setFirstLogin(true);
                            console.log("Changing first login");
                            //console.log(firstLogin);
                        } else {
                            showMessage({
                                message: 'Su contraseña se ha cambiado con éxito.',
                                type: 'success',
                                icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                                duration: 4000,
                                animated: true,
                            });
                            navigation.navigate(NavigationConstants.LOGIN);
                           
                        }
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
        }
    };
    useEffect(() => {
        //console.log(firstLogin)
        if (firstLogin) {
            //console.log("si es firstlogin")
            if (status == 3) {
                changeStatus(
                    //body
                    {
                        id: userId,
                        status: 1,
                    },
                    //onSuccess
                    () => {
                        console.log("Success.");

                        navigation.navigate(NavigationConstants.HOME);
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
                setFirstLogin(false);
            }
        }
    }, [firstLogin]);

    const comparePasswords = (confirmPasswrd) => {
        if (!(password === confirmPasswrd)) {
            showMessage({
                message: 'Las contraseñas no coinciden.',
                type: 'success',
                backgroundColor: Colors.ROSA_OSCURO,
                icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                duration: 4000,
                animated: true,
            });
            return false;
        } else {
            setValidPassword(true);
            return true;
        }
    };

    const checkPasswordValidity = (value) => {
        const isValidLength = /^.{8,16}$/;
        const isNonWhiteSpace = /^\S*$/;
        const isContainsNumber = /^(?=.*[0-9]).*$/;
        const isContainsLowercase = /^(?=.*[a-z]).*$/;
        let errorMessage = null;

        switch (true) {
            case !isValidLength.test(value):
                errorMessage = 'Password must be 8-16 Characters Long.';
                return errorMessage;
                break;
            case !isNonWhiteSpace.test(value):
                errorMessage = 'Password must not contain Whitespaces.';
                return errorMessage;
                break;
            case !isContainsNumber.test(value):
                errorMessage = 'Password must contain at least one Digit.';
                return errorMessage;
                break;
            case !isContainsLowercase.test(value):
                errorMessage = 'Password must have at least one Lowercase Character.';
                return errorMessage;
                break;
            default:
                break;
        }
    };


    return (
        <>
            <Container>
                <KeyboardAvoidingView enabled>
                    <Text style={styles.titleText}>Cambiar contraseña</Text>
                    <InputText text={'Nueva contraseña'} type={"default"}
                        value={password}
                        hidden={seePassword}
                        onChange={text => setPassword(text)}
                        max={16}
                    >
                        <TouchableOpacity
                            style={styles.wrapperIcon}
                            onPress={() => setSeePassword(!seePassword)}>
                            <Image source={seePassword ? require('../../assets/Eye.png') : require('../../assets/EyeActive.png')} style={styles.icon} />
                        </TouchableOpacity>
                    </InputText>

                    <InputText text={'Confirmar contraseña'} type={"default"}
                        value={confirmPassword}
                        hidden={seeConfirmPassword}
                        onChange={text => setConfirmPassword(text)}
                        max={16}
                    >
                        <TouchableOpacity
                            style={styles.wrapperIcon}
                            onPress={() => setSeeConfirmPassword(!seeConfirmPassword)}>
                            <Image source={seeConfirmPassword ? require('../../assets/Eye.png') : require('../../assets/EyeActive.png')} style={styles.icon} />
                        </TouchableOpacity>
                    </InputText>

                    <PrimaryButton text={'Enviar'}
                        onPress={() => (handleSubmit())}>
                    </PrimaryButton>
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
    section: {
        backgroundColor: '#F5F5F5',
        flexDirection: 'row',
        alignContent: 'center',
        justifyContent: 'center',
    },
    titleText: {
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 32,
        alignSelf: 'center',
        color: '#6F82A8',
        margin: 10,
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
    back: {
        textAlign: 'center',
        alignSelf: 'center',
        fontSize: 17,
        color: '#6F82A8',
        marginBottom: 5,
    },
});

const mapStateToProps = state => {
    return {
        userId: state.authReducer.id,
        status: state.authReducer.status,
    };
};

const mapDispatchToProps = dispatch => {
    return {
        changePassword: (body, successCb, errorCb) =>
            dispatch(changePasswordAction(body, successCb, errorCb)),
        changeStatus: (body, successCb, errorCb) =>
            dispatch(changeStatusAction(body, successCb, errorCb)),
    };
};


export default connect(mapStateToProps, mapDispatchToProps)(ChangePasswordForm);