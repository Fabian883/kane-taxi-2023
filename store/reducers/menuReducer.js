import { ACTIVATE_DISPONIBILITY_SUCCESS, ACTIVATE_DISPONIBILITY_ERROR } from "../constants/menuConstants";
import { USER_INFORMATION_SUCCESS, USER_INFORMATION_ERROR } from "../constants/menuConstants";
import { UPDATE_USER_INFORMATION_SUCCESS, UPDATE_USER_INFORMATION_ERROR } from "../constants/menuConstants";
import { VEHICLE_INFORMATION_SUCCESS, VEHICLE_INFORMATION_ERROR } from "../constants/menuConstants";
import { UPDATE_VEHICLE_INFORMATION_SUCCESS, UPDATE_VEHICLE_INFORMATION_ERROR } from "../constants/menuConstants";
import { LAST_TRIPS_SUCCESS, LAST_TRIPS_ERROR } from "../constants/menuConstants";
import { TRIP_DETAILS_SUCCESS, TRIP_DETAILS_ERROR } from "../constants/menuConstants";
import { CHANGE_STATE_SUCCESS, CHANGE_STATE_ERROR } from "../constants/menuConstants";

const initialState = {
    // name: null,
    // id: null,
    // token: null,
    // taxiId: null,
    user: {},
    taxi: {},
    lastTrips: {},
    tripDetails: {},
};

const menuReducer = (state = initialState, action) =>{
    switch(action.type) {
        case ACTIVATE_DISPONIBILITY_SUCCESS: {
            const results = action.data;
            action.onSuccessCb(results);
            return{
                ...state,
            }
        }
        case USER_INFORMATION_SUCCESS: {
            action.onSuccessCb();
            const results = action.data
            return{
                ...state,
                user: results
            };
        }
        case USER_INFORMATION_ERROR: {
            action.onErrorCb();
            return{
                ...state,
            }
        }
        case UPDATE_USER_INFORMATION_SUCCESS: {
            action.onSuccessCb();
            return{
                ...state,
            }
        }
        case VEHICLE_INFORMATION_SUCCESS: {
            action.onSuccessCb();
            const results = action.data
            return{
                ...state,
                taxi: results
            };
        }
        case UPDATE_VEHICLE_INFORMATION_SUCCESS: {
            action.onSuccessCb();
            const results = action.data
            console.log(results)
            return{
                ...state,
            }
        }
        case LAST_TRIPS_SUCCESS: {
            action.onSuccessCb();
            const results = action.data
            return{
                ...state,
                lastTrips: results
            }
        }
        case TRIP_DETAILS_SUCCESS: {
            const results = action.data
            action.onSuccessCb();
            return{
                ...state,
                tripDetails: results
            }
        }
        case CHANGE_STATE_SUCCESS: {
            action.onSuccessCb();
            return{
                ...state,
            }
        } 
        case CHANGE_STATE_ERROR: {
            action.onErrorCb();
            return{
                ...state,
            }
        }
        case ACTIVATE_DISPONIBILITY_ERROR: {
            action.onErrorCb();
            return{
                ...state,
            }
        }
        case UPDATE_USER_INFORMATION_ERROR: {
            action.onErrorCb();
            return{
                ...state,
            }
        }
        case UPDATE_VEHICLE_INFORMATION_ERROR: {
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

export default menuReducer;