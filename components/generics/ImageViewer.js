import React, {useState, useRef} from "react";
import {Colors} from '../../styles/Colors';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import RBSheet from "react-native-raw-bottom-sheet";
import Ionicons from 'react-native-vector-icons/Ionicons';
import ImagePicker from './ImagePicker.js'
import FastImage from 'react-native-fast-image'
import { uploadPhotoAndGetLink } from '../../store/util/imageRequests';

const ImageViewer = ({
    placeholder='Visualizar imagen',
    url='http://via.placeholder.com/640x360',
    type,
    filePrefix,
    handleType,
    onImageChange,
}) => {
    const [value,setValue] = useState('');
    const handlePhoto = async (img) => {
        const url = await uploadPhotoAndGetLink(handleType + img.fileName, img.uri);
        onImageChange(url);
    }
    const innerRef = useRef();
    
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
                    name={'ellipsis-vertical-outline'}
                    size={28}
                    color={Colors.AZUL_OSCURO}
                    style={styles.icon}
                />
            </TouchableOpacity>
            <RBSheet
                ref={innerRef}
                height={550}
                >
                {/*<TouchableOpacity style={styles.exit} onPress={()=>innerRef?.current.close()}>
                        <Ionicons name="close-outline" 
                            size={28}
                            color={Colors.AZUL_OSCURO}
                            style={styles.icon} />
                </TouchableOpacity>*/}
                <View style={styles.mainBody}>
                    <FastImage
                        style={styles.image}
                        source={{
                            uri: url,
                            priority: FastImage.priority.normal,
                        }}
                        resizeMode={FastImage.resizeMode.center}
                    />
                    
                    <ImagePicker placeholder={"Cambiar imagen"} type={type} filePrefix={filePrefix}
                        onImageReturned={img => handlePhoto(img)}
                        max={50}
                    ></ImagePicker>
                </View>
            </RBSheet>
        </View>
        </>
    );
};

const styles = StyleSheet.create({
    section: {
        backgroundColor: '#F5F5F5',
        flexDirection: 'row',
        alignContent: 'center',
        justifyContent: 'center',
        marginBottom: 5
    },
    mainBody: {
        backgroundColor: '#F5F5F5',
        flex: 1,
        justifyContent: 'center',
        alignContent: 'center',
        padding: 30,
    },
    exit: {
        position: 'absolute',
        top: 0,
        right: 0,
        zIndex: 3,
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
    },
    image: {
      width: 300,
      height: 300,
      marginBottom: 50,
    },
});

export default ImageViewer;