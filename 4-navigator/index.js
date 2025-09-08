// NAVIGATOR

const addressLat = 15;
const addressLong = 11;
const positionLat = 23;
const positionLong = 70;


function getDistance(start_x, start_y, finish_x, finish_y) {
    return ((finish_x - start_x)**2 + (finish_y - start_y)**2)**(0.5);
}

console.log(getDistance(positionLat, positionLong, addressLat, addressLong));