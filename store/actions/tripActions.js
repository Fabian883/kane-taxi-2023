import {ACCEPT_TRIP_SUCCESS, 
        ACCEPT_TRIP_ERROR,
        CANCEL_TRIP_SUCCESS,
        CANCEL_TRIP_ERROR,
        FINISH_TRIP_SUCCESS,
        FINISH_TRIP_ERROR,
        TRIP_DETAILS_SUCCESS, 
        TRIP_DETAILS_ERROR,
        CUSTOMER_RATE_SUCCESS,
        CUSTOMER_RATE_ERROR,
        PANIC_ALERT_SUCCESS,
        PANIC_ALERT_ERROR,
        BEGIN_TRIP_SUCCESS,
        BEGIN_TRIP_ERROR
    } from '../constants/tripConstants';
        

import {acceptTrip, beginTrip, cancelTrip, finishTrip, getTripDetails,customerRating,panicAlert } from '../requests/tripRequests';

export const acceptTripAction = (body, onSuccessCb, onErrorCb) => {
    return async dispatch => {
        await acceptTrip(
            body,
            dispatch,
            acceptTripSuccess,
            acceptTripError,
            onSuccessCb,
            onErrorCb,
        );
    };
};

export const acceptTripSuccess = (data, onSuccessCb) => {
    return {
        type: ACCEPT_TRIP_SUCCESS,
        data,
        onSuccessCb,
    };
};

export const acceptTripError = (error, onErrorCb) => {
    return {
        type: ACCEPT_TRIP_ERROR,
        error,
        onErrorCb,
    };
};

export const beginTripAction = (body, onSuccessCb, onErrorCb) => {
    return async dispatch => {
        await beginTrip(
            body,
            dispatch,
            beginTripSuccess,
            beginTripError,
            onSuccessCb,
            onErrorCb,
        );
    };  
};

export const beginTripSuccess = (data, onSuccessCb) => {
    return {
        type: BEGIN_TRIP_SUCCESS,
        data,
        onSuccessCb,
    };
};

export const beginTripError = (error, onErrorCb) => {
    return {
        type: BEGIN_TRIP_ERROR,
        error,
        onErrorCb,
    };
};

export const cancelTripAction = (body, onSuccessCb, onErrorCb) => {
    return async dispatch => {
        await cancelTrip(
            body,
            dispatch,
            cancelTripSuccess,
            cancelTripError,
            onSuccessCb,
            onErrorCb,
        );
    };
};
export const customerRatingAction = (body, onSuccessCb, onErrorCb) => {
    return async dispatch => {
        await customerRating(
            body,
            dispatch,
            customerRatingSuccess,
            customerRatingError,
            onSuccessCb,
            onErrorCb,
        );
    };
};

export const customerRatingSuccess = (data, onSuccessCb) => {
    return {
        type: CUSTOMER_RATE_SUCCESS,
        data,
        onSuccessCb,
    };
};

export const customerRatingError = (error, onErrorCb) => {
    return {
        type: CUSTOMER_RATE_ERROR,
        error,
        onErrorCb,
    };
};

export const cancelTripSuccess = (data, onSuccessCb) => {
    return {
        type: CANCEL_TRIP_SUCCESS,
        data,
        onSuccessCb,
    };
};

export const cancelTripError = (error, onErrorCb) => {
    return {
        type: CANCEL_TRIP_ERROR,
        error,
        onErrorCb,
    };
};

export const finishTripAction = (body, onSuccessCb, onErrorCb) => {
    return async dispatch => {
        await finishTrip(
            body,
            dispatch,
            finishTripSuccess,
            finishTripError,
            onSuccessCb,
            onErrorCb,
        );
    };
};

export const finishTripSuccess = (data, onSuccessCb) => {
    return {
        type: FINISH_TRIP_SUCCESS,
        data,
        onSuccessCb,
    };
};

export const finishTripError = (error, onErrorCb) => {
    return {
        type: FINISH_TRIP_ERROR,
        error,
        onErrorCb,
    };
};

export const panicAlertAction = (body,onErrorCb,onSuccessCb) => {
    return async dispatch => {
       await panicAlert( 
        body,
        dispatch,
        panicAlertSuccess,
        panicAlertError,
        onErrorCb,
        onSuccessCb,
       );
    };
}

export const panicAlertError = (error,onErrorCb) => {
    return {
        type: PANIC_ALERT_ERROR,
        error,
        onErrorCb,
    }
}

export const panicAlertSuccess = (data,onSuccessCb) => {
    return {
        type: PANIC_ALERT_SUCCESS,
        data,
        onSuccessCb,
    }
}
export const fetchTripDetails = (tripId,onSuccessCb,onErrorCb) => {
    return async dispatch => {
        await getTripDetails(
            tripId,
            dispatch,
            tripDetailsSuccess,
            tripDetailsError,
            onSuccessCb,
            onErrorCb,            
        );
    };
};

export const tripDetailsSuccess = (data, onSuccessCb) => {
    return{
        data,
        onSuccessCb,
        type: TRIP_DETAILS_SUCCESS,
    };
};

export const tripDetailsError = (error, onErrorCb) => {
    return{
        type: TRIP_DETAILS_ERROR,
        error,
        onErrorCb,
    }
};


