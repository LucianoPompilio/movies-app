import React from 'react'
import { useState } from 'react';
export const Buscador = ({listadoState, setListadoState }) => {
    const [busqueda, setBusquedaState] = useState('');
    const [noEncontrado, setNoEncontrado] = useState(false);
     
    const buscarPeli = (e) => {
        //crear estado y acutalizarlo 
        setBusquedaState(e.target.value);

        //filtrar para buscar la pelicula
        let pelis_encontradas = listadoState.filter(peli => {
            return peli.titulo.toLowerCase().includes(busqueda.toLowerCase());
        });

        //comprobar si hay resultados
        if(busqueda.length <= 1 || pelis_encontradas <= 0){
            pelis_encontradas = JSON.parse(localStorage.getItem("pelis"));
            setNoEncontrado(true);
        }else{
                setNoEncontrado(false);
            }
        

        //actualizar el estado del listado con lo que he filtrado
        setListadoState(pelis_encontradas);

        //si el input esta vacio, volver a mostrar todas las peliculas
        //
        }


    
  return (

            <div className="search">
                <h3 className="title">Buscador</h3>
                {(noEncontrado === true && busqueda.length > 1) && (
                    <span className="noEncontrado">No se han encontrado peliculas</span>
                )}
                <form>
                    <input type="text" 
                        autocomplete="off"
                        name="busqueda"
                        id="search_field"
                        value={busqueda}
                        onChange={buscarPeli}
                        />
                    <button id="search">Buscar</button>
                </form>
            </div>
  )
}
