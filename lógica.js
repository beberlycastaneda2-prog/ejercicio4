let arreglo=[]
let Nombre=document.getElementById("Nombre")
let DPI=document.getElementById("DPI")
let correo=document.getElementById("correo")
let boton=document.getElementById("boton")
let caja=document.getElementById("caja")

boton.addEventListener("click",resultado)
function resultado(){

    let nombre2=Nombre.Value
    let dpi=Number(DPI.Value)
let correo2=correo.Value


let informacion ={

A1:nombre2,
A2: dpi,
A3:correo2
}
arreglo.push(informacion)

caja.innerHTML=caja.innerHTML  + 
`<div>
<p>${informacion.A1 }</p>
<p>${informacion.A2 }</p>
<p>${informacion.A3 }</p>
<hr></hr>
</div>`
}