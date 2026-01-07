import React from 'react';
import {
    StyleSheet,
    View,
    ImageBackground
} from 'react-native';


const Container = ({children}) => {
    return (
        <View style={styles.mainBody}>
            <ImageBackground source={require('../../assets/background.png')} resizeMode="cover" style={styles.image}>
                <View style={styles.cont}>
                        {children}
                </View>
            </ImageBackground>
        </View >
    )
}

const styles = StyleSheet.create({
    mainBody: {
        flex: 1,
        justifyContent: 'center',
        alignContent: 'center',
        backgroundColor: '#6F82A8',
    },
    image: {
        flex: 1,
        justifyContent: 'center',
    },
    cont: {
        backgroundColor: '#F5F5F5',
        marginLeft: 25,
        marginRight: 25,
        borderRadius: 20,
        padding: 10,
    },
});

export default Container;