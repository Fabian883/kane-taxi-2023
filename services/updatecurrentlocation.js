import Geolocation from "react-native-geolocation-service";
import { setCurrentLocationAction } from "../store/actions/locationActions.js";
import BackgroundService from "react-native-background-actions";
import { connect } from "react-redux";
import { useEffect } from "react";

const sleep = (time) =>
  new Promise((resolve) => setTimeout(() => resolve(), time));

const options = {
  taskName: "Location updater",
  taskTitle: "Kane-Taxi",
  taskDesc: "Estoy disponible para viajes",
  taskIcon: {
    name: "ic_launcher",
    type: "mipmap",
  },
  parameters: {
    delay: 600000,
  },
};

const UpdateLocationService = ({
  setLocationInBackend,
  userId,
  isServiceActive,
}) => {
  const updateLocationTask = async (taskDataArguments) => {
    const { delay } = taskDataArguments;

    await new Promise(async () => {
      for (let i = 0; BackgroundService.isRunning(); i++) {
        Geolocation.getCurrentPosition(
          (position) => {
            setLocationInBackend(
              {
                id: userId,
                longitud: position.coords.longitude,
                latitud: position.coords.latitude,
              },
              //onSuccess
              () => {
                console.log(
                  "Se actualizo la ubicacion correctamente. lat: " +
                    position.coords.latitude +
                    " lng: " +
                    position.coords.longitude +
                    " id: " +
                    userId
                );
              },
              //onError
              () => {
                console.log("Error al actualizar ubicacion");
              }
            );
          },
          (error) => console.log(error),
          { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 }
        );
        await sleep(delay);
      }
    });
  };

  const toggleBackground = async () => {
    if (!isServiceActive) {
      await BackgroundService.stop();
    } else {
      try {
        await BackgroundService.start(updateLocationTask, options);
        console.log("Successful service start");
      } catch (e) {
        console.log("Error", e);
      }
    }
  };

  useEffect(() => {
    toggleBackground();
  }, [isServiceActive]);
};

const mapStateToProps = (state) => {
  return {
    userId: state.authReducer.id,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    setLocationInBackend: (body, successCb, errorCb) =>
      dispatch(setCurrentLocationAction(body, successCb, errorCb)),
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(UpdateLocationService);
