const numero1=parseInt(prompt("Ingresa el primer numero"))
const numero2=parseInt(prompt("Ingresa el segundo numero"))
const numero3=parseInt(prompt("Ingresa el tercer numero"))
if(numero1 > numero2 && numero1 > numero3){
    document.write("El " + numero1 + "es mas grande")
}else {
    if(numero2 > numero1 && numero2 > numero3)
        document.write("El numero "+ numero2 + "es el mas grande")
    else
        document.write("El numero " + numero3 + " es el mas grande")
}