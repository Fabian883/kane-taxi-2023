import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import {Colors} from '../../styles/Colors';

const WelcomeMessage = ({onPress}) => {
  return (
    <View style={styles.border}>
      <Text style={styles.newTrip}>
        ¡Bienvenida a Kãnè Taxi!
      </Text>
      <TouchableOpacity style={styles.bottomSection} onPress={onPress} >
          <Text style={styles.bottomText}>
            Activa la disponibilidad para buscar viajes.
          </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  border: {
    //justifyContent: 'flex-end',
    height: 'auto',
    width: '100%',
    borderTopWidth: 2,
    borderColor: Colors.CELESTE_PALIDO,
    backgroundColor: '#FFFFFF',
    padding: '3%',
  },
  newTrip: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 24,
    color: Colors.AZUL_OSCURO,
  },
  bottomSection: {
    marginVertical: '10%',
    display: 'flex', 
    justifyContent: 'center',
  },
  bottomText: {
    fontSize: 20,
    color: Colors.ROSA_PALO,
    fontWeight: 'bold',
  },
});

export default WelcomeMessage;