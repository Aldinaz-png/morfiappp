const contenido = document.getElementById('Contenido')
const contenidito = document.getElementById('Contenidito')
 async function obtenerDatos() {
    try {
      const response = await fetch('https://api.spoonacular.com/recipes/complexSearch?query=pasta&apiKey=84edc23d25674b59ac3d85f7bd685b8c'); // 
      
      if (!response.ok) {
        throw new Error('Error en la solicitud'); // Lanzar un error si la respuesta no es exitosa
      }
      console.log(response)
      const data = await response.json(); // Convertir la respuesta a formato JSON
      
      // Hacer algo con los datos recibidos
      console.log(data);
         
      
  // const productosMapeados = data.map(producto => ({
  //         id: producto.id,
  //         title: producto.title,
  //         price: producto.price
  //       }));
    
       
   contenido.innerHTML = data.map(producto => 
        `<div>
           <h2>ID: ${producto.id}</h2>
           <h2>Categoria: ${producto.category}</h2>
           <h3>Título: ${producto.title}</h3>
           <p>Precio: $${producto.price}</p>
           <img src=${producto.image}>
         </div>`
      )
      // .join('');  


      // contenido.innerHTML = `Un dato random respecto a este articulo... su categoría es:  ${data[8].price}<br>
      // <img src=${data[0].image} style = "width = 20%" >
      // `
       } catch (error) {
      console.log(error); // Capturar y manejar cualquier error
    }


  }
  
  

  obtenerDatos();




