let numGatti = 44;
let numGattiInFila = 6;

let numFile = Math.floor(numGatti / numGattiInFila);
console.log(numFile);

let numGattiFuori = numGatti % numGattiInFila;
console.log(numGattiFuori);

let numGattiMancanti = numGattiInFila - numGattiFuori;
console.log(numGattiMancanti);

console.log(`Ci sono ${numFile} file di gatti e ne mancano ${numGattiMancanti} per una nuova fila con un avanzo di ${numGattiFuori}`);
