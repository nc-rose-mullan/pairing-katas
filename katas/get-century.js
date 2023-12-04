function getCentury(num) {
    const century = Math.ceil(num / 100);

    if (century % 10 === 1) {
        return century.toString() + "st"
    }

    if (century % 10 === 2) {
        return century.toString() + "nd"
    }

    if (century % 10 === 3) {
        return century.toString() + "rd"
    }

    return century.toString() + "th"
}

module.exports = getCentury;
