import AsyncStorage from '@react-native-async-storage/async-storage';

export const getToken = async () => {
    let token = await Promise.resolve(AsyncStorage.getItem('token'));
    return token;
};