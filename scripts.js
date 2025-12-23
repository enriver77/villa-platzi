var vp = document.getElementById("villaplatzi");
var papel = vp.getContext("2d");

var teclas = {
	UP: 38,
	DOWN: 40,
	LEFT: 37,
	RIGHT: 39
};


var fondo = {
	url: "imagenes/tile.png",
	cargaOK: false
};

var vaca = {
	url: "imagenes/vaca.png",
	cargaOK: false,
	//Creo una variable X y Y para vaca y pollo en arreglo, 
	//y la de cerdo la inicializo en cero
	x : [],
	y : []
};

var cerdo = {
	url: "imagenes/cerdo.png",
	cargaOK: false,
	x : 0,
	y : 0
};

var pollo = {
	url: "imagenes/pollo.png",
	cargaOK: false,
	x : [],
	y : []
};
 
//Para la cantidad de animales a dibujar, entre 4 a 12.
var cantidad = aleatorio(4,12);

//Creamos objeto de la imagen de fondo
fondo.imagen = new Image();
fondo.imagen.src = fondo.url;
//Cuando el navegador cargue la imagen de fondo, el automaticamente no lo va a dibujar
//en el canvas. Para eso escuchamos cuando suceda el evento de carga de esa imagen
//y le asignamos la funnción cargarFondo, quien es la que se va a encargar de dibujar 
//en el canvas.
fondo.imagen.addEventListener("load", cargarFondo);

//Creamos objeto de la imagen de vaca
vaca.imagen = new Image();
vaca.imagen.src = vaca.url;
vaca.imagen.addEventListener("load", cargarVaca);

//Creamos objeto de la imagen de cerdo
cerdo.imagen = new Image();
cerdo.imagen.src = cerdo.url;
cerdo.imagen.addEventListener("load", cargarCerdo);

//Creamos objeto de la imagen de pollo
pollo.imagen = new Image();
pollo.imagen.src = pollo.url;
pollo.imagen.addEventListener("load", cargarPollo);

//Cuando ocurre cada evento de carga, se ejecutan estas funciones las cuales se encargan 
//de llamar a la funcion de dibujar
function cargarFondo ()
{
	fondo.cargaOK = true;
	dibujar();
}
 
 function cargarVaca ()
{
	vaca.cargaOK = true;
	dibujar();
}

function cargarCerdo ()
{
	cerdo.cargaOK = true;
	dibujar();
}

function cargarPollo ()
{
	pollo.cargaOK = true;
	dibujar();
}

//Aqui se evalua cual imagen ha cargado, para que siga el orden de carga que queremos
function dibujar()
{
	//Si el fondo cargó, se dibuja en pantalla.
	if(fondo.cargaOK)
	{
		papel.drawImage(fondo.imagen , 0 , 0);
	}
	
	//Si el objeto de la vaca ya cargo, se ejecuta el ciclo en donde se colocan cantidades 
	// de vacas aleatorias en posiciones aleatorias.
	//Tambien se guardan en el arreglo las posiciones aleatorias que se generaron para 
	//posteriormente saber redibujar el objeto cuando movamos el cerdo en el teclado
	if(vaca.cargaOK)
	{
		for( var v = 0; v < cantidad; v++)
		{
			var x = (aleatorio (1,6)*60);
			var y = (aleatorio (0,4)*77);
			vaca.x[v] = x;
			vaca.y[v] = y;
			papel.drawImage(vaca.imagen, x , y);
			console.log(cantidad);
		}
	}
	
	if(cerdo.cargaOK)
	{	
		var x = (aleatorio (0,7)*60);
		var y = (aleatorio (0,7)*60);
		cerdo.x = x;
		cerdo.y = y;
		papel.drawImage(cerdo.imagen, x , y);		
	}
	
	if(pollo.cargaOK)
	{
		for(var p =0; p <cantidad ; p++)
		{
			var x = (aleatorio (0,7)*39);
			var y = (aleatorio (0,7)*55);
			pollo.x [p] = x;
			pollo.y [p] = y;
			papel.drawImage(pollo.imagen, x , y);
			console.log(cantidad);
		}		
	}
}


function aleatorio(min, maxi)
{
	var resultado;
	resultado =  Math.floor(Math.random() * (maxi - min + 1)) + min;
	return resultado;
}

function moverCerdo(x,y)
{
	papel.drawImage(cerdo.imagen,x,y);
}

function dibujarOtraVez()//redibujamos los objetos, solo que sin el ciclo y utilizando los numero aleatorios de la funcion dibujar
{
	if(fondo.cargaOK)
	{
		papel.drawImage(fondo.imagen , 0 , 0);
	}
	 if(vaca.cargaOK)
	 {
	 	for( var v = 0; v < cantidad; v++)
		{
			papel.drawImage(vaca.imagen , vaca.x[v] , vaca.y[v]);
			console.log(cantidad);
		}
	 }
	 if(pollo.cargaOK)
	 {
	 	for( var p = 0; p < cantidad; p++)
		{
			papel.drawImage(pollo.imagen , pollo.x[p] , pollo.y[p]);
			console.log(cantidad);
		}
	 }
}

document.addEventListener("keyup", moverTecla);//identificamos el evento del teclado y restamos o sumamos posicion, segun la tecla 
	function moverTecla(evento)
	{
			var movimiento = 5;
			switch (evento.keyCode)
		{
			case teclas.UP:
				cerdo.y = cerdo.y - movimiento;
				dibujarOtraVez();
				moverCerdo(cerdo.x,cerdo.y);
				//cerdo.y = cerdo.y - movimiento;
			break;
			case teclas.DOWN:
				cerdo.y = cerdo.y + movimiento;	
				dibujarOtraVez();
				moverCerdo(cerdo.x,cerdo.y);
				//cerdo.y = cerdo.y + movimiento;				
			break;
			case teclas.LEFT:
				cerdo.x = cerdo.x - movimiento;
				dibujarOtraVez();
				moverCerdo(cerdo.x,cerdo.y);
				//cerdo.x = cerdo.x - movimiento;				
			break;
			case teclas.RIGHT:
				cerdo.x = cerdo.x + movimiento;	
				dibujarOtraVez();
				moverCerdo(cerdo.x,cerdo.y);
				//cerdo.x = cerdo.x + movimiento;				
			break;
			default:
				console.log("Otra tecla");
			break;
		}	
	}	