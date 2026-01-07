import { apiRequestLogged } from "../util/apiRequest";

export const acceptTrip = async (
    body,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
)=>{
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/trips/acceptTrip';
    await apiRequestLogged(
        endpoint,
        {
            method: 'POST',
            body: JSON.stringify({
                ...body
            })
        },
        dispatch,
        onSuccess,
        onError,
        onSuccessCb,
        onErrorCb,
    )
};

export const beginTrip = async (
    body,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb

) => {
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/trips/beginTrip';
    await apiRequestLogged(
        endpoint,
        {
            method: 'POST',
            body: JSON.stringify({
                ...body
            })
        },
        dispatch,
        onSuccess,
        onError,
        onSuccessCb,
        onErrorCb,
    )
}

export const cancelTrip = async (
    body,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
)=>{
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/trips/cancelTrip';
    await apiRequestLogged(
        endpoint,
        {
            method: 'POST',
            body: JSON.stringify({
                ...body
            })
        },
        dispatch,
        onSuccess,
        onError,
        onSuccessCb,
        onErrorCb,
    )
};

export const finishTrip = async (
    body,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
)=>{
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/trips/finishTrip';
    await apiRequestLogged(
        endpoint,
        {
            method: 'POST',
            body: JSON.stringify({
                ...body
            })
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
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/retrieve/tripDetails/'+tripId;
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


export const panicAlert = async(
    body,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
) => {
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/trips/alertPanicMode';
    await apiRequestLogged(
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

export const customerRating = async (
    body,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
)=>{
    console.log(body);
    const endpoint = 'https://us-central1-kane-2023.cloudfunctions.net/app/trips/rateCustomer';
    await apiRequestLogged(
        endpoint,
        {
            method: 'POST',
            body: JSON.stringify({
                idUser: body.idCustomer, 
                idTaxi: body.idTaxi, 
                idRide: body.idRide, 
                score: body.rating,
                comment: body.comment
            })
        },
        dispatch,
        onSuccess,
        onError,
        onSuccessCb,
        onErrorCb,
    )
};