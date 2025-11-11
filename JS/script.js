function sumar(){
    //declarar las variables
    const n1=parseInt(document.getElementById('n1').value);
    const n2=parseInt(document.getElementById('n2').value);

    const suma=n1+n2;

    //mostrar resultado en input con.value
    document.getElementById('resultado1').value=suma;
    document.getElementById('btsumar').style.background='red'

    //mostrar resultado en etiqueta
    document.getElementById('resultado2').innerText=(`El resultado es: ${suma}`);
    document.getElementById('resultado3').innerHTML=(`<h4>Total: ${suma}</h4>`)

    alert("el resultado de la suma es: "+suma)
}

function dividir(){
    const n1=parseInt(document.getElementById('n1').value);
    const n2=parseInt(document.getElementById('n2').value);

    const divicion=n1/n2;

    document.getElementById('resultado1').value=divicion;
}

function multiplicar(){
    const n1=parseInt(document.getElementById('n1').value);
    const n2=parseInt(document.getElementById('n2').value);

    const multiplicacion=n1*n2;

    document.getElementById('resultado1').value=multiplicacion;
}

function restar(){
    const n1=parseInt(document.getElementById('n1').value);
    const n2=parseInt(document.getElementById('n2').value);

    const disminucion=n1-n2;

    document.getElementById('resultado1').value=disminucion;
}

function calcularedad(){
    const fechanacimiento=new Date(document.getElementById('fechaNacimiento').value)
    const fechactual=new Date()

    let edadcalcular=fechactual.getFullYear()-fechanacimiento.getFullYear();

    document.getElementById('resultadoEdad').value=edadcalcular

    if (fechactual.getMonth()<fechanacimiento.getMonth()||
    fechactual.getMonth()==fechanacimiento.getMonth()&&
    fechactual.getDay()<fechanacimiento.getDay()){
        edadcalcular--;
    }
}

function calcularventa(){
    let valorunitario=parseFloat(document.getElementById('valor').value)
    let cantidad=parseInt(document.getElementById('cantidad').value)

    let subtotal1=valorunitario*cantidad
    let iva=subtotal1*0.19
    let total1=subtotal1+iva

    document.getElementById('subtotal').value=subtotal1.toLocaleString;
    document.getElementById('iva').value=iva.toLocaleString;
    document.getElementById('total').value=total1.toLocaleString;
}

function calcularventa2(){
    let producto=document.getElementById('nombre').value;
    let valorunitario=parseFloat(document.getElementById('valor').value);
    let cantidad=parseInt(document.getElementById('cantidad').value);

    if(producto==""){
        alert("ingrese el nombre del producto")
        document.getElementById('nombre').style.borderColor='red'
    }
    else{
        document.getElementById('nombre').style.borderColor=''
    }

    document.getElementById('resultado').style.display='block';

    


    let subtotal1=valorunitario*cantidad
    let iva=subtotal1*0.19
    let descuento=0

    if(subtotal1>=350000){
        descuento=subtotal1*0.22
    }
    else if(subtotal1>=200000){
        descuento=subtotal1*0.15
    }
    else if(subtotal1>=100000){
        descuento=subtotal1*0.10
    }
    else{
        descuento=0
    }
    let total1=subtotal1+iva-descuento
   

    document.getElementById('subtotal').value=subtotal1.toLocaleString('es-ES');
    document.getElementById('iva').value=iva.toLocaleString('es-ES');
    document.getElementById('descuento').value=descuento.toLocaleString('es-ES');
    document.getElementById('total').value=total1.toLocaleString('es-ES');
}

function calcularventa3(){
    let producto=document.getElementById('nombre').value;
    let valorunitario=parseFloat(document.getElementById('valor').value);
    let cantidad=parseInt(document.getElementById('cantidad').value);

    if(producto==""){
        alert("ingrese el nombre del producto")
        document.getElementById('nombre').style.borderColor='red'
    }
    else{
        document.getElementById('nombre').style.borderColor=''
    }

    let subtotal1=valorunitario*cantidad
    let iva=subtotal1*0.19
    let descuento=0

    if(subtotal1>=350000){
        descuento=subtotal1*0.22
    }
    else if(subtotal1>=200000){
        descuento=subtotal1*0.15
    }
    else if(subtotal1>=100000){
        descuento=subtotal1*0.10
    }
    else{
        descuento=0
    }
    let total1=subtotal1+iva-descuento

    if(producto.toLowerCase()=="huevo"){
        iva = 0;
       
    }
    document.getElementById('subtotal').innerText=subtotal1.toLocaleString('es-ES');
    document.getElementById('iva').innerText=iva.toLocaleString('es-ES');
    document.getElementById('descuento').innerText=descuento.toLocaleString('es-ES');
    document.getElementById('total').innerText=total1.toLocaleString('es-ES');
}