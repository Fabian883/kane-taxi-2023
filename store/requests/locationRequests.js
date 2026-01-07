import { apiRequest, apiRequestLogged } from "../util/apiRequest";

export const setCurrentLocation = async (
  body,
  dispatch,
  onSuccess,
  onError,
  onSuccessCb,
  onErrorCb
) => {
  const endpoint =
    "https://us-central1-kane-2023.cloudfunctions.net/app/location/setCurrentLocationTaxi";
  await apiRequestLogged(
    endpoint,
    {
      method: "POST",
      body: JSON.stringify({
        ...body,
      }),
    },
    dispatch,
    onSuccess,
    onError,
    onSuccessCb,
    onErrorCb
  );
};
