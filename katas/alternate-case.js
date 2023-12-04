function alternateCase(string) {
  const str2 = string.replace(" ", "  ");
  console.log(str2);
  const str = [];
  for (let i = 0; i < str2.length; i++) {
    if (i % 2 === 0) {
      str.push(str2[i].toUpperCase());
    } else if (i % 2 === 1) {
      str.push(str2[i]);
    }
  }
  console.log[str];

  return str.join("").replace("  ", " ");
}

module.exports = alternateCase;
