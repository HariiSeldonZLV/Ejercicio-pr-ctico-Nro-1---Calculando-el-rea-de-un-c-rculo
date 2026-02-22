var diametro=prompt("Ingrese el diametro de la circunferencia")
radio=diametro/2;
area=Math.PI*Math.pow(radio,2);
//mensaje por consola
console.log(area);
//mensaje por ventana de alqerta
window.alert("El valos del area para la circunferencia del diámetro " + diametro + " es igual a " + area);
//muestra el resultado en la página web
var resultado = document.getElementById("resultado");
resultado.innerHTML = "El valor del area para la circunferencia diámetro " + diametro + " es igual a " + area;