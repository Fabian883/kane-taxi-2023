import axios from 'axios';
const fetchLocation = async (direction) => {
    const fragment = direction.split(', ');
    try {
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${Number(fragment[0])},${Number(fragment[1])}&key=AIzaSyDCTYqs_Jmm73H0IRieidmcvFFvFY0DMXM`
      );
      if (response.data && response.data.results && response.data.results.length > 0) {
        const location = response.data.results[0].formatted_address;
        console.log(location);
        return location;
      }
    } catch (error) {
      console.error('Error al obtener la ubicación:', error);
    }
  };
  export default fetchLocation;