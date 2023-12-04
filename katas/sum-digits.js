function sumDigits(num) {
  const numString = num.toString().split("");
  if (numString.length === 1) return num;

  let count = 0;

  for (let i = 0; i < numString.length; i++) {
    const regexNum = /[0-9]/;
    if (regexNum.test(numString[i])) {
      console.log(numString[i]);
      count += Number(numString[i]);
    }
  }
  return count;
}

module.exports = sumDigits;
