let claus = 'Claus Smith';
let Bobb = 'Bobb Martin';
let popo = 'popo doss';
let kaka = 'kaka Shookup';
let vvss = 'vvss Banks';
let Dnyaneshwari = 'Dnyaneshwari Raut';

const element = React.createElement(
  "ul",
  {
    style: {
      color: "blue",
      fontSize: "24px"
    }
  },
  React.createElement("li", null, claus),
  React.createElement("li", null, Bobb),
  React.createElement("li", null, popo),
  React.createElement("li", null, kaka),
  React.createElement("li", null, vvss),
  React.createElement("li", null, Dnyaneshwari)
);

ReactDOM.render(element, document.getElementById('root'));