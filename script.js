//Creating a oject about a Rolling Dice
let dice = {
  total_sides: 6, //property
  roll: function () {
    //method
    let randomNumber = Math.floor(Math.random() * this.total_sides + 1);
    return randomNumber;
  },
};
let button = document.getElementById("button");
button.onclick = function () {
  let result = dice.roll(); // result = any random number from 1 - 6
  document.getElementById("diceholder").innerHTML = result;
};
