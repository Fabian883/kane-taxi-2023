import { ACTIVATE_DISPONIBILITY, ACTIVATE_DISPONIBILITY_SUCCESS, ACTIVATE_DISPONIBILITY_ERROR } from "../constants/menuConstants";
import { USER_INFORMATION, USER_INFORMATION_SUCCESS, USER_INFORMATION_ERROR } from "../constants/menuConstants";
import { UPDATE_USER_INFORMATION, UPDATE_USER_INFORMATION_SUCCESS, UPDATE_USER_INFORMATION_ERROR } from "../constants/menuConstants";
import { VEHICLE_INFORMATION, VEHICLE_INFORMATION_SUCCESS, VEHICLE_INFORMATION_ERROR } from "../constants/menuConstants";
import { UPDATE_VEHICLE_INFORMATION, UPDATE_VEHICLE_INFORMATION_SUCCESS, UPDATE_VEHICLE_INFORMATION_ERROR } from "../constants/menuConstants";
import { LAST_TRIPS, LAST_TRIPS_SUCCESS, LAST_TRIPS_ERROR } from "../constants/menuConstants";
import { TRIP_DETAILS, TRIP_DETAILS_SUCCESS, TRIP_DETAILS_ERROR } from "../constants/menuConstants";
import { activateDriver, getUserInformation, getVehicleInformation, updateUserInformation, updateVehicleInformation, getLastTrips, getTripDetails } from "../requests/menuRequests";

export const activate = (body, onSuccessCb, onErrorCb) => {
    return async dispatch => {
        await activateDriver(
            body,
            dispatch,
            activateSuccess,
            activateError,
            onSuccessCb,
            onErrorCb,
        );
    };
};

export const userInformation = (userId, onSuccessCb, onErrorCb) => {
    return async dispatch => {
        await getUserInformation(
            userId,
            dispatch,
            userInformationSuccess,
            userInformationError,
            onSuccessCb,
            onErrorCb,
        );
    };
};

export const vehicleInformation = (taxiId, onSuccessCb, onErrorCb) => {
    return async dispatch => {
        await getVehicleInformation(
            taxiId,
            dispatch,
            vehicleInformationSuccess,
            vehicleInformationError,
            onSuccessCb,
            onErrorCb,
        );
    };
};

export const updateUserInformationAction = (body,onSuccessCb,onErrorCb) => {
    return async dispatch => {
        await updateUserInformation(
            body,
            dispatch,
            updateUserSuccess,
            updateUserError,
            onSuccessCb,
            onErrorCb,
        );
    }
};

export const updateVehicleInformationAction = (body,onSuccessCb,onErrorCb) => {
    return async dispatch => {
        await updateVehicleInformation(
            body,
            dispatch,
            updateVehicleSuccess,
            updateVehicleError,
            onSuccessCb,
            onErrorCb,
        );
    }
};

export const lastTrips = (userId,onSuccessCb,onErrorCb) => {
    return async dispatch => {
        await getLastTrips(
            userId,
            dispatch,
            lastTripsSuccess,
            lastTripsError,
            onSuccessCb,
            onErrorCb,
        );
    }
};

export const tripDetails = (tripId,onSuccessCb,onErrorCb) => {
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

export const activateSuccess = (data, onSuccessCb) => {
    return{
        data,
        onSuccessCb,
        type: ACTIVATE_DISPONIBILITY_SUCCESS,
    };
};

export const activateError = (error, onErrorCb) => {
    return{
        type: ACTIVATE_DISPONIBILITY_ERROR,
        error,
        onErrorCb,
    }
};

export const userInformationSuccess = (data, onSuccessCb) => {
    return{
        data,
        onSuccessCb,
        type: USER_INFORMATION_SUCCESS,
    };
};

export const userInformationError = (error, onErrorCb) => {
    return{
        type: USER_INFORMATION_ERROR,
        error,
        onErrorCb,
    };
};

export const updateUserSuccess = (data, onSuccessCb) => {
    return{
        data,
        onSuccessCb,
        type: UPDATE_USER_INFORMATION_SUCCESS,
    };
};

export const updateUserError = (error, onErrorCb) => {
    return{
        type: UPDATE_USER_INFORMATION_ERROR,
        error,
        onErrorCb,
    }
};

export const vehicleInformationSuccess = (data, onSuccessCb) => {
    return{
        data,
        onSuccessCb,
        type: VEHICLE_INFORMATION_SUCCESS,
    };
};

export const vehicleInformationError = (error, onErrorCb) => {
    return{
        type: VEHICLE_INFORMATION_ERROR,
        error,
        onErrorCb,
    };
};

export const updateVehicleSuccess = (data, onSuccessCb) => {
    return{
        data,
        onSuccessCb,
        type: UPDATE_VEHICLE_INFORMATION_SUCCESS,
    };
};

export const updateVehicleError = (error, onErrorCb) => {
    return{
        type: UPDATE_VEHICLE_INFORMATION_ERROR,
        error,
        onErrorCb,
    }
};

export const lastTripsSuccess = (data, onSuccessCb) => {
    return{
        data,
        onSuccessCb,
        type: LAST_TRIPS_SUCCESS,
    };
};

export const lastTripsError = (error, onErrorCb) => {
    return{
        type: LAST_TRIPS_ERROR,
        error,
        onErrorCb,
    }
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