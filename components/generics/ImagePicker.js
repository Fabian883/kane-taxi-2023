import React, {useState, useRef} from "react";
import {Colors} from '../../styles/Colors';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import RBSheet from "react-native-raw-bottom-sheet";
import Ionicons from 'react-native-vector-icons/Ionicons';
import FlashMessage, { showMessage } from 'react-native-flash-message';

const ImagePicker = ({
    placeholder='Seleccione la imagen',
    onImageReturned,
    filePrefix = '',
    fileName = '',
}) => {
    const [value,setValue] = useState('');
    const [image,setImage] = useState(null)
    
    const innerRef = useRef();
    const openCamera = () =>{
        let options = {}
        launchCamera(options, response => {
            console.log('Response: ', response);
            console.log("subidaaaa")
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.error) {
                console.log('ImagePicker Error: ', response.error);
            } else if (response.customButton) {
                console.log('User tapped custom button: ', response.customButton);
                showMessage({
                    message: 'Se ha finalizado con éxito.',
                    type: 'success',
                    icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                    duration: 4000,
                    animated: true,
                });
            } else {
                const {assets} = response;
                const img = assets ? assets[0] : null;
                setImage(img);
                setValue(img.fileName);
                innerRef.current.close();
                onImageReturned(img)
            }
        });
    }

    const openGallery = () =>{
        let options = {}
        launchImageLibrary(options, response => {
            console.log('Response = ', response);
            //setImage(null);
            //setImageUri(null);
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.error) {
                console.log('ImagePicker Error: ', response.error);
            } else if (response.customButton) {
                console.log('User tapped custom button: ', response.customButton);
                showMessage({
                    message: 'Se ha finalizado con éxito.',
                    type: 'success',
                    icon: props => <Image source={require("../../assets/kane-logo.png") } {...props} />,
                    duration: 4000,
                    animated: true,
                });
            } else {
                const {assets} = response;
                const img = assets ? assets[0] : null;
                setImage(img);
                setValue(filePrefix + fileName);
                img.fileName = filePrefix + fileName;
                innerRef.current.close();
                onImageReturned(img);
            }
        });
    }

    return(
        <>
        <View>
            <TouchableOpacity
                style={styles.section}
                onPress={()=>innerRef.current.open()}>
                <TextInput
                    style={styles.input}
                    editable={false}
                    placeholder= {placeholder}
                    placeholderTextColor="#6F82A8"
                    autoCapitalize="none"
                    keyboardType="email-address"
                    returnKeyType="next"
                    underlineColorAndroid="#f000"
                    blurOnSubmit={false}
                    value={value}       />
                <Ionicons
                    Ionicons
                    name={'download-outline'}
                    size={28}
                    color={Colors.AZUL_OSCURO}
                    style={styles.icon}
                />
            </TouchableOpacity>
            <RBSheet
                ref={innerRef}>
                <View>
                    <TouchableOpacity style={styles.button} activeOpacity={0.5}
                        onPress={()=>openGallery()}>
                        <Text style={styles.buttonText}>Abrir Galería</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.button} activeOpacity={0.5}
                        onPress={()=>openCamera()}>
                        <Text style={styles.buttonText}>Abrir Cámara</Text>
                    </TouchableOpacity>
                    
                    
                </View>
            </RBSheet>
        </View>
        <FlashMessage position={'top'}/>   
        </>
    );
};

const styles = StyleSheet.create({
    section: {
        backgroundColor: '#F5F5F5',
        flexDirection: 'row',
        alignContent: 'center',
        justifyContent: 'center',
    },
    button: {
        backgroundColor: '#6F82A8',
        borderWidth: 0,
        height: 50,
        width: '55%',
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
        borderRadius: 30,
        marginTop: 30,
        marginBottom: 10,
    },
    buttonText: {
        color: '#F5F5F5',
        paddingVertical: 10,
        fontSize: 20,
        fontWeight: 'bold',
    },
    input: {
        flex: 1,
        flexDirection: 'row',
        alignItems:'center',
        height: 52,
        paddingLeft: 15,
        paddingRight: 15,
        borderWidth: 3,
        borderRadius: 10,
        borderColor: '#F6BDBA',
        borderStyle: 'dashed',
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

export default ImagePicker;