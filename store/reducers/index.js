import { combineReducers } from "redux";
import authReducer from "./authReducer";
import menuReducer from "./menuReducer";
import tripReducer from "./tripReducer";
import locationReducer from "./locationReducer";


const rootReducer = combineReducers({
    authReducer: authReducer,
    menuReducer: menuReducer,
    tripReducer: tripReducer,
    locationReducer: locationReducer,
});

export default rootReducer;