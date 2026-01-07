import { apiRequest, apiRequestLogged } from "../util/apiRequest";

export const postLogin = async (
    body,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
) =>{
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/login/taxista';
    await apiRequest(
        endpoint,
        {
            method: 'POST',
            body: JSON.stringify({
                ...body
            }),
        },
        dispatch,
        onSuccess,
        onError,
        onSuccessCb,
        onErrorCb,
    )
};

export const registerDriver = async(
    body,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
) => {
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/register/taxista';
    await apiRequest(
        endpoint,
        {
            method: 'POST',
            body: JSON.stringify({
                ...body
            }),
        },
        dispatch,
        onSuccess,
        onError,
        onSuccessCb,
        onErrorCb,
    )
};

export const registerTaxi = async(
    body,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
) => {
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/register/taxi';
    await apiRequest(
        endpoint,
        {
            method: 'POST',
            body: JSON.stringify({
                ...body
            }),
        },
        dispatch,
        onSuccess,
        onError,
        onSuccessCb,
        onErrorCb,
    )
};

export const generateOTP = async(
    body,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
) => {
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/recovery/generate';
    await apiRequest(
        endpoint,
        {
            method: 'POST',
            body: JSON.stringify({
                ...body
            }),
        },
        dispatch,
        onSuccess,
        onError,
        onSuccessCb,
        onErrorCb,
    )
};

export const verifyOTP = async(
    body,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
) => {
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/recovery/verify';
    await apiRequest(
        endpoint,
        {
            method: 'POST',
            body: JSON.stringify({
                ...body
            }),
        },
        dispatch,
        onSuccess,
        onError,
        onSuccessCb,
        onErrorCb,
    )
};

export const changePassword = async(
    body,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
) => {
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/recovery/update-password';
    await apiRequest(
        endpoint,
        {
            method: 'POST',
            body: JSON.stringify({
                ...body
            }),
        },
        dispatch,
        onSuccess,
        onError,
        onSuccessCb,
        onErrorCb,
    )
};

export const changeStatus = async(
    body,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
) => {
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/update/taxista-status';
    await apiRequestLogged(
        endpoint,
        {
            method: 'PUT',
            body: JSON.stringify({
                ...body
            }),
        },
        dispatch,
        onSuccess,
        onError,
        onSuccessCb,
        onErrorCb,
    )
};