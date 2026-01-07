import {StyleSheet} from 'react-native';
import {Colors} from './Colors'
export const styleModal = StyleSheet.create({
    Container: {
        backgroundColor:'#ffffff',
        margin:30,
        padding:40, 
        top:'10%',
        height:500, 
        borderRadius:15,
        alignItems: 'center'
    },
    Title:{
        color:Colors.AZUL_OSCURO,
        textDecorationLine:'underline',
        fontWeight:'bold',
        top:'-10%',
        fontSize:44
    },
    backgroundModal: {
        backgroundColor:'#000000aa',
        flex:1
    },
    positionText: {
        color:Colors.AZUL_OSCURO, 
        fontSize:20,
      
    },
    containerIconPosition: {
        top:-20, 
        flexDirection:'row',
        right:10
    },
    containerButtton:{
        flexDirection:'row', 
        top:120,
        left:15
    },
    acceptButton: {
        backgroundColor:Colors.AZUL_OSCURO,
        borderRadius:15
    },
    cancelButton:{
        backgroundColor:Colors.CELESTE_PALIDO, 
        borderRadius:15, 
        width:100
    },
    acceptButtonText:{
        color:Colors.BLANCO_HUESO,
        fontWeight:'bold', 
        padding:22
    },
    cancelButtonText:{
        color:Colors.AZUL_OSCURO,
        fontWeight:'bold', 
        padding:22
    },
    containerIconPerson:{
        flexDirection:'row', 
        top:15, 
        right:15
    },
    clientNameText:{
        top:30, 
        fontSize:20, 
        color:Colors.AZUL_OSCURO
    },
    startIcon:{
        top:10, 
        padding:15,
        right:70
    },
    ratingText:{
        left:40, 
        bottom:35, 
        color:Colors.AZUL_OSCURO,
        fontSize:20
    },
    profitText:{
        color:Colors.AZUL_OSCURO, 
        top:40, 
        fontSize:20, 
        left:20
    },
    paymentText:{
        color:Colors.AZUL_OSCURO, 
        top:50, 
        fontSize:20, 
        left: 30
    }
})