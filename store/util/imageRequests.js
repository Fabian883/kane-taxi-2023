import storage from '@react-native-firebase/storage';

export const uploadPhotoAndGetLink = async (imageName,photoPath) => {
    try {
        const reference = storage().ref(imageName);
        await reference.putFile(photoPath);
        const url = await reference.getDownloadURL();
        console.log('Enlace de la foto:', url);
        return url;
    } catch (error) {
        console.log('Error al subir la foto:', error);
        return null;
    }
};