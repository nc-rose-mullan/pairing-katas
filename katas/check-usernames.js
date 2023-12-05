function checkUsernames(array) {
/*
    for (i=0; i<array.length; i++) {

    const regex = /[^a-z0-9_]/
    //const usernameRegex = /[A-Z]/g;
    if (array[i].length >= 5 && array[i].length <= 20 ) {
        if (regex.test(array[i]) === true) {
            return false
        }
        return true
    }
    return false

    }
    return false
    */
    for (let i=0; i<array.length; i++) {
        if (array[i].length < 5 || array[i].length > 20) return false;

        const regex = /[A-Z]/g;
        if (regex.test(array[i])) return false;

        const regex2 = /[^a-z0-9_]/g;
        if (regex2.test(array[i])) return false;
    }
    return true
}


module.exports = checkUsernames;
