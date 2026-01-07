import {
  SET_CURRENT_LOCATION_SUCCESS,
  SET_CURRENT_LOCATION_ERROR,
} from "../constants/locationConstants";

import { setCurrentLocation } from "../requests/locationRequests";

export const setCurrentLocationAction = (body, onSuccessCb, onErrorCb) => {
  return async (dispatch) => {
    await setCurrentLocation(
      body,
      dispatch,
      setCurrentLocationSuccess,
      setCurrentLocationError,
      onSuccessCb,
      onErrorCb
    );
  };
};

export const setCurrentLocationSuccess = (data, onSuccessCb) => {
  return {
    type: SET_CURRENT_LOCATION_SUCCESS,
    data,
    onSuccessCb,
  };
};

export const setCurrentLocationError = (error, onErrorCb) => {
  return {
    type: SET_CURRENT_LOCATION_ERROR,
    error,
    onErrorCb,
  };
};
