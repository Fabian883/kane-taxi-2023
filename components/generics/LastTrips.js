import React, {useState} from 'react';
import {
    Switch,
    View,
    StyleSheet,
    Text,
    Modal,
    ScrollView,
    TouchableOpacity
} from 'react-native';
import { Colors } from '../../styles/Colors.js';
import { Icon } from '@rneui/themed';
import PrimaryButton from '../auth/PrimaryButton.js';
import PastTripDetails from './PastTripDetails.js';

const LastTrips = ({onPress}) => {

    const [modalVisible, setModalVisible] = useState(false);

    return (

        <View style={styles.backgroundModal}>

            <View style={styles.modalContent}>
                <Text style={styles.Title}>Últimos viajes</Text>
                <ScrollView style={{ width: '100%' }}>

                    <View style={{ alignItems: 'center' }}>
                        <TouchableOpacity style={styles.containerIconPerson} onPress={() => setModalVisible(true)}>
                            <Icon name='person' size={80} type='material' color={Colors.AZUL_OSCURO} />
                            <View style={{ flexDirection: 'column' }}>
                                <View >
                                    <Text style={styles.clientNameText}
                                    >Nombre de la cliente</Text>
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
                                    <Icon name='star' size={30} type='material' color={Colors.ROSA_OSCURO} />
                                    <Text style={styles.ratingText}>4.3</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.containerIconPerson} onPress={() => setModalVisible(true)}>
                            <Icon name='person' size={80} type='material' color={Colors.AZUL_OSCURO} />
                            <View style={{ flexDirection: 'column' }}>
                                <View >
                                    <Text style={styles.clientNameText}
                                    >Nombre de la cliente</Text>
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
                                    <Icon name='star' size={30} type='material' color={Colors.ROSA_OSCURO} />
                                    <Text style={styles.ratingText}>4.3</Text>
                                </View>
                            </View>
                        </TouchableOpacity> 
                    </View>

                </ScrollView>

                <PrimaryButton text={'Cerrar'}
                    disabled={false}
                    onPress={()=>onPress()}
                >
                </PrimaryButton>
            </View>

            <Modal transparent={true} visible={modalVisible}>
                <PastTripDetails onPress={()=>{setModalVisible(false)}}></PastTripDetails>
            </Modal>

        </View>
    );
}

const styles = StyleSheet.create({

    //Modal Ultimos viajes
    backgroundModal: {
        backgroundColor: '#000000aa',
        flex: 1,
        padding: 30,
        paddingTop: 150,
        paddingBottom: 120
    },
    modalContent: {
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: Colors.BLANCO_HUESO,
        paddingBottom: 10,
        borderRadius: 15,
        height: '100%',
        width: '100%'
    },
    Title: {
        color: Colors.AZUL_OSCURO,
        fontWeight: 'bold',
        fontSize: 32,
        marginBottom: 10,
        marginTop: 10,
        alignSelf: 'center'
    },
    containerIconPerson: {
        width: '90%',
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1.5,
        borderBottomColor: Colors.AZUL_OSCURO,
        marginTop: 10
    },
    clientNameText: {
        fontSize: 18,
        color: Colors.AZUL_OSCURO,
    },
    ratingText: {
        color: Colors.AZUL_OSCURO,
        fontSize: 20,
        marginStart: 5
    }
});

export default LastTrips;