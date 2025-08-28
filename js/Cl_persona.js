export default class Cl_persona{
  constructor(cedula,cant5,cant10,cant20){
    this.cedula = cedula;
    this.cant5 = cant5;
    this.cant10 = cant10;
    this.cant20 = cant20;
    
  }
  set cedula(cedula){
    this._cedula = cedula;
  }
  get cedula(){
    return this._cedula;
  }
  set cant5(cant5){
    this._cant5 = +cant5;
  }
  get cant5(){
    return this._cant5;
  }
    set cant10(cant10) {
    this._cant10 = +cant10;
  }
  get cant10() {
    return this._cant10;
  }
    set cant20(cant20) {
    this._cant20 = +cant20;
  }
  get cant20() {
    return this._cant20;
  }
   totalAportado(){
     return (this.cant5 *5)+ (this.cant10 *10)+(this.cant20 * 20)
   }
}