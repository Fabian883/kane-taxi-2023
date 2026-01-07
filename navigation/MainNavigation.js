import React from "react";
import { NavigationContainer, NavigationRouteContext } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationConstants } from "../constants/NavigationConstants";
//import HomeScreen from "../screens/main/HomeScreen";
import RegistrationVH1 from "../screens/auth/RegisterVehicleStp1";
export const MainNavigation = () => {

    const Stack = createStackNavigator();

    return(
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName={NavigationConstants.HOME_STACK}
                screenOptions={{
                    headerShown: false,
                    gestureEnabled: true,
                }}>
                <Stack.Screen
                    name={NavigationConstants.HOME_STACK}
                    screenOptions={{}}
                    component={HomeScreen}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );


};

export default MainNavigation;