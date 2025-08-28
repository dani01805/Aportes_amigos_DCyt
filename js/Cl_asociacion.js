export default class Cl_asociacion{
  constructor(){
    this.acBilletes5 = 5;
    this.acBilletes10 = 10;
    this.acBilletes20= 5;
  
  }
  procesarPersonas(p){
    this.acBilletes5 += p.cant5;
    this.acBilletes10 += p.cant10;
    this.acBilletes20 += p.cant20;
    
  }
montoTotal(){
  return (this.acBilletes5 * 5)+(this.acBilletes10 *10)+(this.acBilletes20*20);
}
porcBillete20(){
  let totalBilletes = this.acBilletes5 +this.acBilletes10 +this.acBilletes20;
  
  return (this.acBilletes20 /totalBilletes)*100
}
}