const countVeg = require('../katas/count-veg');

describe ("countVeg", () => {
    test ("return quantity of one array", () => {
        //check root
        const array = [
            {name: 'Parsnip', type: 'root', quantity: 4},
            {name: 'Broccoli', type: 'brassica', quantity: 1},
            {name: 'Carrot', type: 'root', quantity: 5},
            {name: 'Onion', type: 'bulb', quantity: 3},
            {name: 'Chard', type: 'leaf', quantity: 3},
            {name: 'Runner beans', type: 'legume', quantity: 8}
          ];
        const string = 'bulb';
        const expectedOutput = 3;
        const actualOutput = countVeg(array, string);
        expect(actualOutput).toBe(expectedOutput);    
    })
    test ("return quantity of one type of vegetable in an object of arrays", () => {
        const array = [
            {name: 'Parsnip', type: 'root', quantity: 4},
            {name: 'Broccoli', type: 'brassica', quantity: 1},
            {name: 'Carrot', type: 'root', quantity: 5},
            {name: 'Onion', type: 'bulb', quantity: 3},
            {name: 'Chard', type: 'leaf', quantity: 3},
            {name: 'Runner beans', type: 'legume', quantity: 8}
          ];
          const string = 'brassica';
          const expectedOutput = 1;
          const actualOutput = countVeg(array, string);
          expect(actualOutput).toBe(expectedOutput);
    })
    test("returned combined quantity of one type of vegetable in an object of arrays", () => {
        const array = [
            {name: 'Parsnip', type: 'root', quantity: 4},
            {name: 'Broccoli', type: 'brassica', quantity: 1},
            {name: 'Carrot', type: 'root', quantity: 5},
            {name: 'Onion', type: 'bulb', quantity: 3},
            {name: 'Chard', type: 'leaf', quantity: 3},
            {name: 'Runner beans', type: 'legume', quantity: 8}
          ];
          const string = 'root';
          const expectedOutput = 9;
          const actualOutput = countVeg(array, string);
          expect(actualOutput).toBe(expectedOutput);
    })
})