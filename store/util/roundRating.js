const roundRating = (rating) => {
    console.log('rating: ' + rating);
    console.log( typeof(rating));
    return Number(rating).toFixed(1);
}

export default roundRating;