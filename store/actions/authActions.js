import { postLogin, registerDriver, registerTaxi, generateOTP, verifyOTP, changePassword, changeStatus } from '../requests/authRequests';
import { LOGIN, LOGIN_SUCCESS, LOGIN_ERROR, REGISTER_DRIVER_SUCCESS, REGISTER_DRIVER_ERROR, REGISTER_TAXI_SUCCESS, REGISTER_TAXI_ERROR, GENERATE_OTP_SUCCESS, GENERATE_OTP_ERROR, VERIFY_OTP, VERIFY_OTP_SUCCESS, VERIFY_OTP_ERROR,CHANGE_PASSWORD, CHANGE_PASSWORD_SUCCESS, CHANGE_PASSWORD_ERROR, CHANGE_STATUS_SUCCESS, CHANGE_STATUS_ERROR } from '../constants/authConstants';

export const loginSuccess = (data, onSuccessCb) =>{
    console.log(data);
    return{
        data,
        onSuccessCb,
        type: LOGIN_SUCCESS
    };
};

export const loginError = (error, onErrorCb) => {
    return{
        type: LOGIN_ERROR,
        error,
        onErrorCb,
    }
};
export const driverRegisterSuccess = (data, onSuccessCb) =>{
    return{
        data,
        onSuccessCb,
        type: REGISTER_DRIVER_SUCCESS
    };
};

export const driverRegisterError = (error, onErrorCb) => {
    console.log("Register driver error")
    console.log(error)
    return{
        type: REGISTER_DRIVER_ERROR,
        error,
        onErrorCb,
    }
};
export const taxiRegisterSuccess = (data, onSuccessCb) =>{
    return{
        data,
        onSuccessCb,
        type: REGISTER_TAXI_SUCCESS
    };
};

export const taxiRegisterError = (error, onErrorCb) => {
    return{
        type: REGISTER_TAXI_ERROR,
        error,
        onErrorCb,
    }
};

export const driverRegister = (body,onSuccessCb,onErrorCb) => {
    return async dispatch => {
        await registerDriver(
            body,
            dispatch,
            driverRegisterSuccess,
            driverRegisterError,
            onSuccessCb,
            onErrorCb,
        );
    }
};

export const taxiRegister = (body,onSuccessCb,onErrorCb) =>{
    return async dispatch => {
        await registerTaxi(
            body,
            dispatch,
            taxiRegisterSuccess,
            taxiRegisterError,
            onSuccessCb,
            onErrorCb,
        );
    }
};

export const login = (body, onSuccessCb, onErrorCb) =>{
    return async dispatch => {
        await postLogin(
            body,
            dispatch,
            loginSuccess,
            loginError,
            onSuccessCb,
            onErrorCb,
        )
    }
}

//Recover password
export const generateOTPaction = (body, onSuccessCb, onErrorCb) => {
    console.log('generateOTPaction');
    return async dispatch => {
        await generateOTP(
            body,
            dispatch,
            generateOTPSuccess,
            generateOTPError,
            onSuccessCb,
            onErrorCb,
        )
    }
};

export const generateOTPSuccess = (data, onSuccessCb) =>{
    console.log('generateOTPSuccess');
    return{
        data,
        onSuccessCb,
        type: GENERATE_OTP_SUCCESS
    };
};

export const generateOTPError = (error, onErrorCb) => {
    console.log('generateOTPError');
    return{
        type: GENERATE_OTP_ERROR,
        error,
        onErrorCb,
    }
};

export const verifyOTPaction = (body, onSuccessCb, onErrorCb) => {
    return async dispatch => {
        await verifyOTP(
            body,
            dispatch,
            verifyOTPSuccess,
            verifyOTPError,
            onSuccessCb,
            onErrorCb,
        )
    }
};

export const verifyOTPSuccess = (data, onSuccessCb) =>{
    return{
        data,
        onSuccessCb,
        type: VERIFY_OTP_SUCCESS
    };
};

export const verifyOTPError = (error, onErrorCb) => {
    return{
        type: VERIFY_OTP_ERROR,
        error,
        onErrorCb,
    }
};

export const changePasswordAction = (body, onSuccessCb, onErrorCb) => {
    return async dispatch => {
        await changePassword(
            body,
            dispatch,
            changePasswordSuccess,
            changePasswordError,
            onSuccessCb,
            onErrorCb,
        )
    }
};

export const changePasswordSuccess = (data, onSuccessCb) =>{
    return{
        data,
        onSuccessCb,
        type: CHANGE_PASSWORD_SUCCESS
    };
};

export const changePasswordError = (error, onErrorCb) => {
    return{
        type: CHANGE_PASSWORD_ERROR,
        error,
        onErrorCb,
    }
};

export const changeStatusAction = (body, onSuccessCb, onErrorCb) =>{
    return async dispatch => {
        await changeStatus(
            body,
            dispatch,
            changeStatusSuccess,
            changeStatusError,
            onSuccessCb,
            onErrorCb,
        )
    }
}

export const changeStatusSuccess = (data, onSuccessCb) =>{
    return{
        data,
        onSuccessCb,
        type: CHANGE_STATUS_SUCCESS
    };
};

export const changeStatusError = (error, onErrorCb) => {
    return{
        type: CHANGE_STATUS_ERROR,
        error,
        onErrorCb,
    }
};