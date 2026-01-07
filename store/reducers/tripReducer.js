import {ACCEPT_TRIP_SUCCESS,
        ACCEPT_TRIP_ERROR,
        FINISH_TRIP_SUCCESS,
        FINISH_TRIP_ERROR,
        CANCEL_TRIP_SUCCESS,
        CANCEL_TRIP_ERROR,
        PANIC_ALERT_SUCCESS,
        PANIC_ALERT_ERROR,
        TRIP_DETAILS_SUCCESS, 
        TRIP_DETAILS_ERROR,
        CUSTOMER_RATE_SUCCESS,
        BEGIN_TRIP_SUCCESS} from '../constants/tripConstants';

const initialState = {
    actualTrip: null,
    tripDetails: {},
};

const tripReducer = (state = initialState, action) =>{
    switch(action.type) {
        case ACCEPT_TRIP_SUCCESS: {
            const results = action.data;
            action.onSuccessCb();
            return{
                ...state,
                actualTrip: results
            };
        }
        case ACCEPT_TRIP_ERROR: {
            action.onErrorCb();
            return{
                ...state,
                actualTrip: null
            };
        }   
        case FINISH_TRIP_SUCCESS: {
            action.onSuccessCb();
            return{
                ...state,
                actualTrip: null
            };
        }
        case CANCEL_TRIP_SUCCESS: {
            return{
                ...state,
                actualTrip: null
            };
        }
        case PANIC_ALERT_SUCCESS:{
            return{
                ...state,
            };
        }
        case TRIP_DETAILS_SUCCESS: {
            const results = action.data
            action.onSuccessCb();
            return{
                ...state,
                tripDetails: results
            }
        }
        case BEGIN_TRIP_SUCCESS: {
           
            const results = action.data
            action.onSuccessCb();
            return{
                ...state,
                tripDetails: results
            }
        }
        case CUSTOMER_RATE_SUCCESS: {
            return{
                ...state,
                actualTrip: null
            };
        }
        default:
            return state;

    };
};

export default tripReducer;