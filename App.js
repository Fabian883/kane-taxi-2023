import 'react-native-gesture-handler';
import React, {useEffect} from 'react';
import AppNavigation from './navigation/AppNavigation';
import { Provider } from 'react-redux';
import {persistor, store} from './store'
import { PersistGate } from 'redux-persist/integration/react';
import messaging from '@react-native-firebase/messaging';
import { getFCMToken } from './utils/pushNotifications';
import { Alert } from 'react-native';

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <AppNavigation />
      </PersistGate>
    </Provider>
  );
}
