import React from "react";
import { NavigationContainer, NavigationRouteContext } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationConstants } from "../constants/NavigationConstants";
//import {MainNavigation} from './MainNavigation';
//import {AuthNavigation} from './AuthNavigation';
import FlashMessage from 'react-native-flash-message';
import HomeScreen from "../screens/main/HomeScreen";
import LoginScreen from "../screens/auth/LoginScreen";
import 'react-native-gesture-handler';
import TaxiImagesScreen from "../screens/auth/TaxiImagesScreen";
import RegisterStep1 from "../screens/auth/RegisterStep1";
import RegisterStep2 from "../screens/auth/RegisterStep2";
import RegisterStep3 from "../screens/auth/RegisterStep3";
import RegisterStep4 from "../screens/auth/RegisterStep4";
import RegisterSuccessScreen from "../screens/auth/RegisterSuccessScreen";
import ForgotPasswordForm from "../screens/auth/ForgotPasswordForm";
import ConfirmationCodeForm from "../screens/auth/ConfirmationCodeForm";
import ChangePasswordForm from "../screens/auth/ChangePasswordForm";
import UserInformation from "../screens/main/UserInformation";
import VehicleInformation from "../screens/main/VehicleInformation";
import LastTrips from "../screens/main/LastTrips";
import PastTripDetails from "../screens/main/PastTripDetails";
import StandbyStatusLogin from "../screens/auth/StandbyStatusLogin"

export const AppNavigation = () => {

    const Stack = createStackNavigator();

    return (
        <NavigationContainer>
            <FlashMessage position="top" />
            <Stack.Navigator
                initialRouteName={NavigationConstants.HomeScreen}
                screenOptions={{
                    headerShown: false,
                    gestureEnabled: false,
                }}>   
                <Stack.Screen
                    name={NavigationConstants.LOGIN}
                    screenOptions={{}}
                    component={LoginScreen}
                />    
                <Stack.Screen
                    name={NavigationConstants.STANDBYLOGIN}
                    screenOptions={{}}
                    component={StandbyStatusLogin}
                />         
                <Stack.Screen
                    name={NavigationConstants.FORGOT_PASSWORD}
                    screenOptions={{}}
                    component={ForgotPasswordForm}
                />
                <Stack.Screen
                    name={NavigationConstants.CONFIRMATION_CODE}
                    screenOptions={{}}
                    component={ConfirmationCodeForm}
                />
                <Stack.Screen
                    name={NavigationConstants.CHANGE_PASSWORD}
                    screenOptions={{}}
                    component={ChangePasswordForm}
                />
                <Stack.Screen
                    name={NavigationConstants.HOME}
                    screenOptions={{}}
                    component={HomeScreen}
                />
                <Stack.Screen
                    name={NavigationConstants.REGISTER1}
                    screenOptions={{}}
                    component={RegisterStep1}
                />
                <Stack.Screen
                    name={NavigationConstants.REGISTER2}
                    screenOptions={{}}
                    component={RegisterStep2}
                />  
                <Stack.Screen
                    name={NavigationConstants.REGISTER3}
                    screenOptions={{}}
                    component={RegisterStep3}
                />
                <Stack.Screen
                    name={NavigationConstants.REGISTER4}
                    screenOptions={{}}
                    component={RegisterStep4}
                    
                />
                <Stack.Screen
                    name={NavigationConstants.REGISTER_SUCCESS}
                    screenOptions={{}}
                    component={RegisterSuccessScreen}
                />     
                <Stack.Screen
                    name={NavigationConstants.TAXI_IMAGES_SIGNUP}
                    screenOptions={{}}
                    component={TaxiImagesScreen}
                /> 
                <Stack.Screen
                    name={NavigationConstants.USER_INFORMATION}
                    screenOptions={{}}
                    component={UserInformation}
                />
                <Stack.Screen
                    name={NavigationConstants.VEHICLE_INFORMATION}
                    screenOptions={{}}
                    component={VehicleInformation}
                />
                <Stack.Screen
                    name={NavigationConstants.LAST_TRIPS}
                    screenOptions={{}}
                    component={LastTrips}
                />
                <Stack.Screen
                    name={NavigationConstants.PAST_TRIP_DETAILS}
                    screenOptions={{}}
                    component={PastTripDetails}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigation