import {
  SET_CURRENT_LOCATION_SUCCESS,
  SET_CURRENT_LOCATION_ERROR,
} from "../constants/locationConstants";

const initialState = {
  currentLat: null,
  currentLng: null,
};

const locationReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_CURRENT_LOCATION_SUCCESS: {
      const results = action.data;
      action.onSuccessCb();
      return {
        ...state,
      };
    }
    case SET_CURRENT_LOCATION_ERROR: {
      action.onErrorCb();
      return {
        ...state,
      };
    }
    default:
      return state;
  }
};

export default locationReducer;
