import React from 'react';
import {
    StyleSheet,
    View,
    TextInput,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Colors} from '../../styles/Colors';

const InputText = ({children, editable = true, text, type, onChange, value, hidden, max, showEdit = false }) => {
    return (
        <View style={styles.section}>
            <TextInput
                style= {styles.input}
                placeholder={text}
                placeholderTextColor="#6F82A8"
                autoCapitalize="none"
                keyboardType={type}
                returnKeyType="next"
                underlineColorAndroid="#f000"
                blurOnSubmit={false}
                onChangeText={onChange}
                value = {value}
                secureTextEntry={hidden}
                maxLength={max}
                editable= {editable}
            />
            {showEdit ? (
                <Ionicons
                    name="pencil-outline"
                    size={28}
                    color={Colors.AZUL_OSCURO}
                    style={styles.icon}
                />
            ) : null}
            {children}
            
        </View>
    )
}

const styles = StyleSheet.create({
    section: {
        backgroundColor: '#F5F5F5',
        flexDirection: 'row',
        alignContent: 'center',
        justifyContent: 'center',
    },
    input: {
        flex: 1,
        height: 52,
        paddingLeft: 15,
        paddingRight: 15,
        borderWidth: 3,
        borderRadius: 10,
        borderColor: '#F6BDBA',
        fontSize: 20,
        backgroundColor: '#FFFFFF',
        marginTop: 15,
    },
    icon: {
        position: 'absolute',
        right: 10, 
        top: 27, 
    }
});

export default InputText;