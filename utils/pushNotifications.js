import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const requestUserPermission = async () => {
  const authStatus = await messaging().requestPermission();
  return authStatus;
};
export const getFCMToken = async () => {
  let FCMToken = await AsyncStorage.getItem('FCMToken');
  console.log('FCMToken', FCMToken)
  if (!FCMToken) {
    try {
      FCMToken = await messaging().getToken();
      await AsyncStorage.setItem('FCMToken', FCMToken);
      //API call
    } catch (error) {
      console.log(error);
      await AsyncStorage.removeItem('FCMToken');
    }
  }
  return FCMToken;
};