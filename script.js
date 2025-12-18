import div1 from './test.js';
import div2 from './app.js';
import card from './card.js';
import car from './card2.js' 
const root=ReactDOM.createRoot(document.querySelector('#container'));
const parent= ()=>{
   return React.createElement('div',{id:'parent'},[div1(),div2(),card(),car()])
};
root.render(parent())
