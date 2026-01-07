import React from "react";
import { NavigationContainer, NavigationRouteContext } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationConstants } from "../constants/NavigationConstants";
import LoginScreen from "../screens/auth/LoginScreen";

export const AuthNavigation = () => {

    const Stack = createStackNavigator();

    return(
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName={NavigationConstants.AUTH_STACK}
                screenOptions={{
                    headerShown: false,
                    gestureEnabled: true,
                }}>
                <Stack.Screen
                    name={NavigationConstants.LOGIN}
                    screenOptions={{}}
                    component={LoginScreen}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );


};

export default AuthNavigation;