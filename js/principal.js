import Cl_persona from "./Cl_persona.js"
import Cl_asociacion from "./Cl_asociacion.js";

let persona1 = new Cl_persona("12122343",2,1,0);
let persona2 = new Cl_persona("33144567",2,3,2);
let persona3 = new Cl_persona("31123456",1,2,3);
let aporte = new Cl_asociacion();
aporte.procesarPersonas(persona1);
aporte.procesarPersonas(persona2);
aporte.procesarPersonas(persona3);

let salida = document.getElementById("salida");
salida.innerHTML=`
<br> Monto total aportado por la persona con cedula:${persona1.totalAportado()};
<br> Monto total aportado por la persona con cedula:${persona2.totalAportado()};
<br> Monto total aportado por la persona con cedula:${persona3.totalAportado()};
 <p>
 <br> total reunido en el dia:${aporte.montoTotal()}
 <br> porcentaje de billetes de 20:${aporte.porcBillete20().toFixed(2)}



`