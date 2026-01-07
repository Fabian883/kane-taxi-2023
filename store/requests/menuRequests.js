import { apiRequestLogged } from "../util/apiRequest";

export const activateDriver = async (
    body,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
) =>{
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/update/taxista-availability';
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

export const getUserInformation = async (
    userId,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
) =>{
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/retrieve/taxistas/'+userId;
    await apiRequestLogged(
        endpoint,
        {
            method: 'GET',
        },
        dispatch,
        onSuccess,
        onError,
        onSuccessCb,
        onErrorCb,
    )
};

export const updateUserInformation = async (
    body,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
) =>{
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/update/updateTaxista';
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

export const getVehicleInformation = async (
    taxiId,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
) =>{
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/retrieve/taxis/'+taxiId;
    await apiRequestLogged(
        endpoint,
        {
            method: 'GET',
        },
        dispatch,
        onSuccess,
        onError,
        onSuccessCb,
        onErrorCb,
    )
};

export const updateVehicleInformation = async (
    body,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
) =>{
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/update/updateTaxi';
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

export const getLastTrips = async (
    userId,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
) =>{
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/retrieve/taxiRecentTrips/' + userId;
    await apiRequestLogged(
        endpoint,
        {
            method: 'GET',
        },
        dispatch,
        onSuccess,
        onError,
        onSuccessCb,
        onErrorCb,
    )
};

export const getTripDetails = async (
    tripId,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
) =>{
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/retrieve/tripDetails/' + tripId;
    await apiRequestLogged(
        endpoint,
        {
            method: 'GET',
        },
        dispatch,
        onSuccess,
        onError,
        onSuccessCb,
        onErrorCb,
    )
};