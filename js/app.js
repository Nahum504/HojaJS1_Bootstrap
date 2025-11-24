/* ======================== HELPERS ======================== */
function $id(id){ return document.getElementById(id); }
function setOut(key, text){
  const el = $id('out-' + key);
  if(el) el.textContent = text;
}
function numVal(id){
  const v = parseFloat($id(id)?.value);
  return Number.isFinite(v) ? v : 0;
}
function strVal(id){ return ($id(id)?.value || '').trim(); }
function parseNums(csv){
  return csv.split(',').map(x=>parseFloat(x.trim())).filter(n=>Number.isFinite(n));
}

/* ======================== EJERCICIOS ======================== */
const exercises = {
  // ----- Salidas a pantalla -----
  salida1(){
    console.log("¡Bienvenido a JavaScript!");
    return "Mensaje enviado a consola: ¡Bienvenido a JavaScript!";
  },
  salida2(){
    const a = numVal('salida2-a'), b = numVal('salida2-b');
    return `Suma: ${a} + ${b} = ${a+b}`;
  },
  salida3(){
    const nombre = prompt("¿Cuál es tu nombre?");
    if(nombre){
      alert(`Hola, ${nombre} 👋`);
      return `Se saludó a: ${nombre}`;
    }
    return "No ingresaste nombre.";
  },
  salida4(){
    let saludo = "Hola desde una variable";
    console.log(saludo);
    return `Variable saludo = "${saludo}" (también en consola)`;
  },
  salida5(){
    const hoy = new Date();
    alert("Fecha actual: " + hoy.toLocaleString());
    return "Mostrada fecha actual en alert.";
  },
  salida6(){
    return "Hola, Mundo (simulando document.write)";
  },

  // ----- Variables -----
  var1(){
    const nombre="Nahum", edad=20, ciudad="Panajachel";
    console.log(nombre, edad, ciudad);
    return `nombre=${nombre}, edad=${edad}, ciudad=${ciudad} (en consola)`;
  },
  var2(){
    const pi = 3.1416;
    return `PI = ${pi}`;
  },
  var3(){
    const n = 42; const texto = "es la respuesta";
    console.log(n + " " + texto);
    return `${n} ${texto}`;
  },
  var4(){
    const a=numVal('var4-a'), b=numVal('var4-b');
    const r = a*b;
    return `${a} * ${b} = ${r}`;
  },
  var5(){
    const edad = parseInt(prompt("Ingresa tu edad:"));
    if(Number.isFinite(edad)){
      return `Tienes ${edad} años.`;
    }
    return `Edad inválida.`;
  },
  var6(){
    const nombre="Nahum", apellido="Albeño";
    return `Nombre completo: ${nombre} ${apellido}`;
  },

  // ----- Funciones -----
  fun1(){
    function sumar(x,y){ return x+y; }
    const a=numVal('fun1-a'), b=numVal('fun1-b');
    return `sumar(${a},${b}) = ${sumar(a,b)}`;
  },
  fun2(){
    function saludar(n){ console.log("Hola, " + n); return "Hola, " + n; }
    const n = strVal('fun2-n') || "Usuario";
    return saludar(n);
  },
  fun3(){
    function areaCirculo(r){ return Math.PI*r*r; }
    const r=numVal('fun3-r');
    return `Área círculo (r=${r}) = ${areaCirculo(r).toFixed(2)}`;
  },
  fun4(){
    function mayor(a,b){ return a>b?a:b; }
    const a=numVal('fun4-a'), b=numVal('fun4-b');
    return `Mayor entre ${a} y ${b} = ${mayor(a,b)}`;
  },
  fun5(){
    function esPar(n){ return n%2===0; }
    const n=numVal('fun5-n');
    return `esPar(${n}) = ${esPar(n)}`;
  },
  fun6(){
    function promedio(arr){
      return arr.reduce((s,n)=>s+n,0)/arr.length;
    }
    const arr=parseNums(strVal('fun6-arr'));
    if(arr.length===0) return "Ingresa números separados por coma.";
    return `Promedio de [${arr.join(', ')}] = ${promedio(arr).toFixed(2)}`;
  },

  // ----- Estructuras condicionales -----
  ec1(){
    const c=numVal('ec1');
    return c>=60 ? "Aprobado ✅" : "Reprobado ❌";
  },
  ec2(){
    const n=numVal('ec2');
    if(n>0) return "Positivo";
    if(n<0) return "Negativo";
    return "Cero";
  },
  ec3(){
    const d=parseInt(numVal('ec3'));
    const dias=["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];
    switch(d){
      case 1:case 2:case 3:case 4:case 5:case 6:case 7:
        return dias[d-1];
      default: return "Número inválido";
    }
  },
  ec4(){
    const a=numVal('ec4a'), b=numVal('ec4b');
    return (a>b) ? `${a} es mayor` : (b>a) ? `${b} es mayor` : `Son iguales`;
  },
  ec5(){
    const e=numVal('ec5');
    return e>=18 ? "Mayor de edad" : "Menor de edad";
  },
  ec6(){
    const n=parseInt(numVal('ec6'));
    switch(true){
      case n%3===0 && n%5===0: return "Divisible por 3 y 5";
      case n%3===0: return "Divisible por 3";
      case n%5===0: return "Divisible por 5";
      default: return "No es divisible por 3 ni 5";
    }
  },

  // ----- IF -----
  if1(){
    const n=numVal('if1');
    if(n>10) return `${n} es mayor que 10`;
    return `${n} no es mayor que 10`;
  },
  if2(){
    const e=numVal('if2');
    if(e>18) return "Eres mayor de 18";
    return "No eres mayor de 18";
  },
  if3(){
    const c=numVal('if3');
    if(c>50) return "Aprobado";
    return "No aprobado";
  },
  if4(){
    const n=numVal('if4');
    if(n>0) return "Es positivo";
    return "No es positivo";
  },
  if5(){
    const a=numVal('if5a'), b=numVal('if5b');
    if(a>b) return `${a} es mayor`;
    if(b>a) return `${b} es mayor`;
    return "Son iguales";
  },

  // ----- IF ELSE -----
  ife1(){
    const t=numVal('ife1');
    return t<20 ? "Hace frío" : "Hace calor";
  },
  ife2(){
    const e=numVal('ife2');
    return e<18 ? "Menor de edad" : "Mayor de edad";
  },
  ife3(){
    const n=numVal('ife3');
    return n%2===0 ? "Par" : "Impar";
  },
  ife4(){
    const c=numVal('ife4');
    return c>=60 ? "Aprobado" : "Reprobado";
  },
  ife5(){
    const n=numVal('ife5');
    return n>0?"Positivo":n<0?"Negativo":"Cero";
  },

  // ----- SWITCH -----
  sw1(){ return exercises.ec3(); },
  sw2(){
    const l=strVal('sw2').toUpperCase();
    switch(l){
      case "A": return "Excelente";
      case "B": return "Bien";
      case "C": return "Regular";
      default: return "Letra inválida";
    }
  },
  sw3(){
    const m=parseInt(numVal('sw3'));
    const meses=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
    return (m>=1 && m<=12) ? meses[m-1] : "Mes inválido";
  },
  sw4(){
    const n=parseInt(numVal('sw4'));
    switch(n%2){
      case 0: return "Par";
      case 1: case -1: return "Impar";
    }
  },
  sw5(){
    const c=strVal('sw5').toLowerCase();
    switch(c){
      case "verde": return "Puedes avanzar";
      case "amarillo": return "Precaución";
      case "rojo": return "Detente";
      default: return "Color inválido";
    }
  },

  // ----- TERNARIO -----
  t1(){
    const e=numVal('t1');
    return e>=18 ? "Mayor de edad" : "Menor de edad";
  },
  t2(){
    const n=numVal('t2');
    return n%2===0 ? "Par" : "Impar";
  },
  t3(){
    const a=numVal('t3a'), b=numVal('t3b');
    return a>b ? `${a} es mayor` : b>a ? `${b} es mayor` : "Son iguales";
  },
  t4(){
    const t=numVal('t4');
    return t>=20 ? "Calor" : "Frío";
  },
  t5(){
    const anio=parseInt(numVal('t5'));
    const edad = new Date().getFullYear() - anio;
    return edad>=18 ? `Sí puede votar (edad ${edad})` : `No puede votar (edad ${edad})`;
  },

  // ----- CICLOS -----
  c1(){
    let out=[];
    for(let i=1;i<=10;i++) out.push(i);
    return out.join(", ");
  },
  c2(){
    let i=1,sum=0;
    while(i<=100){ sum+=i; i++; }
    return `Suma 1..100 = ${sum}`;
  },
  c3(){
    const n=parseInt(numVal('c3'));
    let out=[];
    for(let i=1;i<=10;i++) out.push(`${n} x ${i} = ${n*i}`);
    return out.join("\n");
  },
  c4(){
    let out=[], n=2, c=0;
    while(c<10){ out.push(n); n+=2; c++; }
    return out.join(", ");
  },
  c5(){
    let nums=[], n;
    do{
      n=parseInt(prompt("Ingresa un número (negativo para parar):"));
      if(Number.isFinite(n) && n>=0) nums.push(n);
    }while(Number.isFinite(n) && n>=0);
    return `Ingresaste: [${nums.join(", ")}]`;
  },
  c6(){
    const palabra=strVal('c6').toLowerCase();
    let count=0;
    for(let ch of palabra) if(ch==='a') count++;
    return `La palabra "${palabra}" tiene ${count} letra(s) 'a'.`;
  },

  // ----- OBJETOS -----
  o1(){
    const persona={nombre:"Ana", edad:25, ciudad:"Xela"};
    console.log(persona.nombre, persona.edad, persona.ciudad);
    return JSON.stringify(persona, null, 2);
  },
  o2(){
    const coche={
      marca:"Toyota", modelo:"Corolla", anio:2022,
      describir(){ return `${this.marca} ${this.modelo} (${this.anio})`; }
    };
    return coche.describir();
  },
  o3(){
    const rect={ancho:5, alto:3, area(){ return this.ancho*this.alto; }};
    return `Rectángulo ${rect.ancho}x${rect.alto} área=${rect.area()}`;
  },
  o4(){
    const libro={
      titulo:"El principito", autor:"Saint-Exupéry", anio:1943,
      descripcion(){ return `${this.titulo} - ${this.autor} (${this.anio})`; }
    };
    return libro.descripcion();
  },
  o5(){
    const usuario={
      nombre:"user1", contrasena:"123456",
      validar(){ return this.contrasena==="123456"; }
    };
    return `Contraseña correcta? ${usuario.validar()}`;
  },
  o6(){
    const gato={
      nombre:"Michi", edad:2,
      info(){ return `${this.nombre} tiene ${this.edad} años.`; }
    };
    return gato.info();
  },

  // ----- ARRAYS -----
  a1(){
    const arr=[5,10,15,20,25];
    console.log(arr[0], arr[arr.length-1]);
    return `Primero=${arr[0]}, Último=${arr[arr.length-1]}`;
  },
  a2(){
    const ciudades=["Panajachel","Guate","Xela","Antigua","Petén"];
    return `Segunda ciudad: ${ciudades[1]}`;
  },
  a3(){
    let arr=[];
    for(let i=1;i<=5;i++){
      const n=parseFloat(prompt(`Número ${i}:`));
      if(Number.isFinite(n)) arr.push(n);
    }
    const suma=arr.reduce((s,x)=>s+x,0);
    return `Números: [${arr.join(", ")}]\nSuma = ${suma}`;
  },
  a4(){
    const palabras=["sol","luna","agua","tierra","aire"];
    palabras.forEach(p=>console.log(p));
    return palabras.join(", ");
  },
  a5(){
    let nombres=[];
    for(let i=1;i<=5;i++){
      const n=prompt(`Nombre ${i}:`);
      if(n) nombres.push(n);
    }
    return `Array nombres: [${nombres.join(", ")}]`;
  },
  a6(){
    let arr=[], mayores=0;
    for(let i=1;i<=10;i++){
      const n=parseFloat(prompt(`Número ${i}:`));
      if(Number.isFinite(n)){
        arr.push(n);
        if(n>50) mayores++;
      }
    }
    return `Ingresados: [${arr.join(", ")}]\nMayores a 50 = ${mayores}`;
  },

  // ----- ARRAYS DE OBJETOS -----
  ao1(){
    const personas=[{nombre:"Luis",edad:20},{nombre:"María",edad:22},{nombre:"Carlos",edad:19}];
    return personas.map(p=>p.nombre).join(", ");
  },
  ao2(){
    const coches=[
      {marca:"Honda",modelo:"Civic"},
      {marca:"Mazda",modelo:"3"},
      {marca:"Toyota",modelo:"Yaris"},
      {marca:"Nissan",modelo:"Versa"},
      {marca:"Kia",modelo:"Rio"}
    ];
    return coches.map(c=>c.modelo).join(", ");
  },
  ao3(){
    const productos=[
      {nombre:"Mouse",precio:80},
      {nombre:"Teclado",precio:150},
      {nombre:"Monitor",precio:900},
      {nombre:"USB",precio:40}
    ];
    const caros=productos.filter(p=>p.precio>100).map(p=>`${p.nombre} Q${p.precio}`);
    return caros.join("\n");
  },
  ao4(){
    const alumnos=[
      {nombre:"Ana",nota:70},
      {nombre:"Juan",nota:55},
      {nombre:"Sofía",nota:90}
    ];
    return alumnos.filter(a=>a.nota>=60).map(a=>a.nombre).join(", ");
  },
  ao5(){
    const libros=[
      {titulo:"1984",autor:"Orwell"},
      {titulo:"Dune",autor:"Herbert"},
      {titulo:"Clean Code",autor:"Martin"}
    ];
    return libros.map(l=>l.titulo).join(", ");
  },
  ao6(){
    const pelis=[
      {titulo:"Inception", director:"Nolan", anio:2010},
      {titulo:"Spirited Away", director:"Miyazaki", anio:2001},
      {titulo:"Interstellar", director:"Nolan", anio:2014}
    ];
    return pelis.map(p=>`${p.titulo} (${p.anio}) dirigida por ${p.director}.`).join("\n");
  }
};

/* ======================== RUNNER ======================== */
function run(key){
  try{
    const res = exercises[key] ? exercises[key]() : "Ejercicio no encontrado";
    setOut(key, res);
  }catch(err){
    setOut(key, "Error: " + err.message);
    console.error(err);
  }
}
