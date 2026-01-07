import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { Colors } from '../../styles/Colors';
import { TouchableOpacity, Image, Linking } from 'react-native';
import WazeIcon from './WazeIcon';
 
const SearchingTrip = () => {


  return (
    <View style={styles.border}>
      <Text style={styles.newTrip}>
        Buscando viaje...
      </Text>
      <View style={styles.loadingSection}>
        <ActivityIndicator size={55} color={Colors.CELESTE_PALIDO} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  border: {
    //justifyContent: 'flex-end',
    width: '100%',
    borderTopWidth: 2,
    borderColor: Colors.CELESTE_PALIDO,
    backgroundColor: '#FFFFFF',
    paddingTop: '2%',
    paddingStart: '3%'
  },
  loadingSection: {
    marginVertical: '10%',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  newTrip: {
    textAlign: 'center',
    fontSize: 24,
    alignSelf: 'flex-start',
    color: Colors.AZUL_OSCURO,
    fontWeight: 'bold',
    //marginTop: 10,
    //marginLeft: 20, 
  },
});

export default SearchingTrip;