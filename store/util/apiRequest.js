import AsyncStorage from "@react-native-async-storage/async-storage";
import { getToken } from "./token";

export const apiRequest = async (
    endpoint,
    settings,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,  
    onErrorCb,
    onFinish,
  ) => {
    const requestSettings = {
      headers: {'Content-Type': 'application/json; charset=UTF-8'},
      ...settings,
    };
  
    try {
      const response = await fetch(endpoint, requestSettings);
      console.log(JSON.stringify(response));
      const status = response.status;
      console.log(status);
      if (response.ok) {
        const json = await response.json();
        if (onSuccess) {
          dispatch(onSuccess(json, onSuccessCb));
        }
      } else {
        if (onError) {
          dispatch(onError(status, onErrorCb));
        }
      }
      if (onFinish) {
        onFinish();
      }
      return response;
    } catch (error) {
      console.error(error);
      if (onError) {
        dispatch(onError(error, onErrorCb));
      }
    }
  };
  export const apiRequestLogged = async (
    endpoint,
    settings,
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,  
    onErrorCb,
    onFinish,
  ) => {
    const requestSettings = {
      headers: {'Content-Type': 'application/json; charset=UTF-8',
                'x-auth-token': await getToken()},
      ...settings,
    };
    try {
      console.log('requestSettings: ' + JSON.stringify(requestSettings));
      const response = await fetch(endpoint, requestSettings);
      console.log(JSON.stringify(response));
      const status = response.status;
      console.log(status);
      if (response.ok) {
        const json = await response.json();
        if (onSuccess) {
          dispatch(onSuccess(json, onSuccessCb));
        }
      } else {
        if (onError) {
          dispatch(onError(status, onErrorCb));
        }
      }
      if (onFinish) {
        onFinish();
      }
      return response;
    } catch (error) {
      console.error(error);
      if (onError) {
        dispatch(onError(error, onErrorCb));
      }
    }
  };
  