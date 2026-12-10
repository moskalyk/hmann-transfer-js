# hmann-transfer-js
[Hohmann transfer orbit](https://en.wikipedia.org/wiki/Hohmann_transfer_orbit) is a calculation for finding the orbital time between 2 planetary orbits eplitically travelling around the sun. requiring 2 burns to go from: 1. orbit to eplitcal orbit, then 2. eliptical to transfer. another application of Hohmann transfers is the problem of bringing two spacecraft together at the same point. could be for refuelling, assembling a space station, or shipping folks to a docking station.

### example

```js
...
const ToF = 1/2*Period_Transfer / time of flight (e.g. mars to earth)
const T_o_F_days = ToF / 86400
console.log(T_o_F_days) // 258.86 (days)
```

## TODOs
- [ ] abstract the code into functional approaches and nice names
- [ ] sequentialize objects where you can feed in multiple transfer orbits using flyby maneuvers paths
- [ ] align timings of angular alignment to find next orbital time and Earth based dates (& mars sol dates)
- [ ] find windows for various desired planetary objects (planet, moons, asteroids) for probes, cargo, or vehicles
- [ ] build network & refuelling schedule for constant motion ships (CMS)
- [ ] fuel requirements based on ship [pulsed plasma](https://en.wikipedia.org/wiki/Pulsed_plasma_thruster) propulsion
- [ ] program a trap based hoon program with side affect listeners ([e.g. biology](https://github.com/moskalyk/Bio-asH)) in javascript for notify schedule alignment

[source help](https://www.instructables.com/Calculating-a-Hohmann-Transfer/)
