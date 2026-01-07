import React, {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import DatePicker from 'react-native-date-picker';
import InputText from '../auth/InputText';
import {Colors} from '../../styles/Colors';
import moment from 'moment';
import Ionicons from 'react-native-vector-icons/Ionicons';

const DateTimePicker = ({
  label,
  value,
  placeholder = 'Seleccionar Fecha',
  mode = 'date',
  handleChange,
  format = 'YYYY/MM/DD'
}) => {
  const [date, setDate] = useState(value);

  const [isOpen, setIsOpen] = useState(false);
  return (
    <View style={styles.container}>
        <TouchableOpacity
          onPress={() => setIsOpen(true)}>
          <InputText
            editable={false}
            value={value}
            text={placeholder}
          />
          <Ionicons
            Ionicons
            name={'calendar-outline'}
            size={28}
            color={Colors.AZUL_OSCURO}
            style={styles.icon}
          />
        </TouchableOpacity>
        <DatePicker
          modal
          textColor={Colors.AZUL_OSCURO}
          mode={mode}
          open={isOpen}
          date={moment().toDate()}
          onConfirm={newDate => {
            setIsOpen(false);
            handleChange(moment(newDate).format(format));
          }}
          onCancel={() => {
            handleChange(null);
            setIsOpen(false);
          }}
        />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 0,
    margin: 0,
    FontSize: 15,
  },     
  icon: {
      position: 'absolute',
      right: 10, 
      top: 27, 
  }
});

export default DateTimePicker;