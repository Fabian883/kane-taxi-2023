import React from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
} from 'react-native';

const PrimaryButton = ({ text, disabled, onPress, color = 'blue'}) => (
        color == 'gray' ? (
        <TouchableOpacity  style={styles.buttonColorless} 
            activeOpacity={0.5} 
            disabled={disabled}
            onPress={()=>onPress()}>
            <Text style={styles.buttonText}>{text}</Text>
        </TouchableOpacity>
        ) : (
            <TouchableOpacity  style={styles.button} 
                activeOpacity={0.5} 
                disabled={disabled}
                onPress={()=>onPress()}>
                <Text style={styles.buttonText}>{text}</Text>
            </TouchableOpacity>
        )
);

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#6F82A8',
        borderWidth: 0,
        height: 50,
        width: '55%',
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
        borderRadius: 30,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
        elevation: 3,
    },
    buttonColorless: {
        backgroundColor: '#828282',
        borderWidth: 0,
        height: 50,
        width: '55%',
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
        borderRadius: 30,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
        elevation: 3,
    },
    buttonText: {
        color: '#F5F5F5',
        paddingVertical: 10,
        fontSize: 20,
        fontWeight: 'bold',
    }
});

export default PrimaryButton;