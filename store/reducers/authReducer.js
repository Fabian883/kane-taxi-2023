import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry";
import { LOGIN_SUCCESS, REGISTER_DRIVER_ERROR, REGISTER_DRIVER_SUCCESS, REGISTER_TAXI_SUCCESS, REGISTER_TAXI_ERROR, 
            GENERATE_OTP_SUCCESS, GENERATE_OTP_ERROR, VERIFY_OTP_SUCCESS, VERIFY_OTP_ERROR, CHANGE_PASSWORD_SUCCESS, CHANGE_PASSWORD_ERROR, CHANGE_STATUS_SUCCESS, CHANGE_STATUS_ERROR, LOGIN_ERROR } from "../constants/authConstants";
import AsyncStorage from "@react-native-async-storage/async-storage";

const initialState = {
    name: null,
    id: null,
    token: null,
    taxiId: null,
    loggedIn: false,
    status: null,
};

const authReducer = (state = initialState, action) =>{
    switch(action.type) {
        case LOGIN_SUCCESS: {
            const results = action.data;
            action.onSuccessCb(results);
            AsyncStorage.setItem('token', results.token);
            return{
                ...state,
                name: results.name,
                id: results.id,
                taxiId: results.taxiId,
                token: results.token,
                loggedIn: true,
                status: results.status.id,
            }
        }
        case LOGIN_ERROR: {
            action.onErrorCb();
            return{
                ...state,
            }
        }
        case REGISTER_DRIVER_SUCCESS: {
            action.onSuccessCb();
            const results = action.data
            return{
                ...state,
                //id: results.id
            };
        }
        case REGISTER_DRIVER_ERROR: {
            console.log("error reducer")
            console.log(action)
            return{
                ...state,
            }
        }
        case REGISTER_TAXI_SUCCESS: {
            action.onSuccessCb();
            const results = action.data
            return{
                ...state,
                taxiId: results.id
            };
        }
        case REGISTER_TAXI_ERROR: {
            return{
                ...state,
            }
        }
        case GENERATE_OTP_SUCCESS: {
            action.onSuccessCb();
            return{
                ...state,
            }
        }
        case VERIFY_OTP_SUCCESS: {
            action.onSuccessCb();
            return{
                ...state,
            }
        }
        case CHANGE_PASSWORD_SUCCESS: {
            action.onSuccessCb();
            return{
                ...state,
            }
        } 
        case GENERATE_OTP_ERROR: {
            action.onErrorCb();
            return{
                ...state,
            }
        }
        case VERIFY_OTP_ERROR: {
            action.onErrorCb();
            return{
                ...state,
            }
        }
        case CHANGE_PASSWORD_ERROR: {
            action.onErrorCb();
            return{
                ...state,
            }
        }
        case CHANGE_STATUS_SUCCESS: {
            action.onSuccessCb();
            return{
                ...state,
                status: {
                    description: "Habilitado",
                    id: 1,
                },
            }
        } 
        case CHANGE_STATUS_ERROR: {
            action.onErrorCb();
            return{
                ...state,
            }
        }   
        default: {
            //console.log("state default");
            return state;
        }
    };
}

export default authReducer;