const R1 = 149600000
const R2 = 227920000

const earthOrbitalPeriod = R1
const marsOrbitalPeriod = R2

var u = 1.327 * 10**11
var alpha =  Math.PI*(1-1/(2*Math.sqrt(2))*Math.sqrt((earthOrbitalPeriod/marsOrbitalPeriod+1)**3))
console.log(alpha) // angular alignment at the time of start

const GM = 1.327 * 10**11
const a = (R1+R2)/2
const a_transfer = (R1+R2)/2
const Period_Transfer = Math.sqrt(4*Math.PI**2*a**3/GM)

const P1 = 365.25636*86400
const P2 = 686.6812*86400

const V1 = 2*Math.PI*R1/P1
const V2 = 2*Math.PI*R2/P2

const v_perihelion = 2*Math.PI*a_transfer/Period_Transfer* Math.sqrt(2*a_transfer/R1-1)

const delta_v1 = v_perihelion - V1
console.log(delta_v1) // km / s to get to first eliptical orbit

const v_aphelion = 2*Math.PI*a_transfer/Period_Transfer* Math.sqrt(2*a_transfer / R2 - 1)
const delta_v2 = V2 - v_aphelion
console.log(delta_v2) // km / s to get to mars orbit

const ToF = 1/2*Period_Transfer
const T_o_F_days = ToF / 86400
console.log(T_o_F_days)
