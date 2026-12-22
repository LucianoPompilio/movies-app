 export const GuardarEnStorage = (clave, elemento)=> {
//conseguir los elementos que ya tenemos en el localStorage
let elementos = JSON.parse(localStorage.getItem(clave));


//comprobar si es un array
if(Array.isArray(elementos)){
  //añadir un nuevo elemento al array
  elementos.push(elemento);
}else{  
//crear un array con el nuevo elemento
  elementos = [elemento];
}

//guardar en el local storage
localStorage.setItem(clave, JSON.stringify(elementos));

//devbolver objeto guardado
return elemento;

}