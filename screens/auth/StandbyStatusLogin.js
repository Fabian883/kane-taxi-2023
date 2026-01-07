import React from "react";
import { connect } from "react-redux";
import Container from "../../components/auth/Container";
import { Text } from "react-native-paper";
import { View, StyleSheet } from "react-native";
import PrimaryButton from "../../components/auth/PrimaryButton";
import { NavigationConstants } from "../../constants/NavigationConstants";


const StandbyStatusLogin = ({
    navigation
}) => {
    return(
        <Container>
            <Text style={styles.Title}>
               Su cuenta se encuentra en espera.
            </Text>
            <Text style={styles.SubTitle}>
                Su cuenta debe ser verificada por un administrador, en un plazo de 10 días hábiles
                será notificado al correo electrónico suministrado.
            </Text>
            <PrimaryButton 
                text={'Aceptar'}
                onPress={()=>navigation.navigate(NavigationConstants.LOGIN)}
            />
        </Container>
    );
};

const styles = StyleSheet.create({
    Title: {
        textAlign: 'center',
        fontSize: 27,
        alignSelf: 'center',
        color: '#6F82A8',
        margin: 10,
        fontWeight: 'bold',
    },
    SubTitle: {
            textAlign: 'center',
            fontSize: 20,
            alignSelf: 'center',
            color: '#6F82A8',
            margin: 10,
        },   
});
  
export default StandbyStatusLogin;