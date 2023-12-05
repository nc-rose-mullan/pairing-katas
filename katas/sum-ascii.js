// function sumAscii(array) {
//   let asciiValue = array.split("");
//   console.log(asciiValue);
//   const lowerCaseStr = asciiValue.map((string) => string.toLowerCase());
//   console.log(lowerCaseStr);
// }

function sumAscii(array) {
  const multipleNameArray = array.map((name) => name.toLowerCase());

  const newArray = [];

  for (let i = 0; i < multipleNameArray.length; i++) {
    let result2 = 0;

    for (let j = 0; j < multipleNameArray[i].length; j++) {
      result2 += multipleNameArray[i][j].codePointAt();
    }
    newArray.push(result2);
  }

  return newArray;
}

module.exports = sumAscii;
