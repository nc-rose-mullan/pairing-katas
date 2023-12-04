function countVeg(array, string) {
    let count = 0;
    for (let i=0; i<array.length; i++) {
        if (array[i].type === string) {
            console.log(array[i].type);
            console.log(array[i].quantity)
            count += array[i].quantity
            
        }
    }
    
    console.log(count, "<== check this")
    return count
}

module.exports = countVeg;
