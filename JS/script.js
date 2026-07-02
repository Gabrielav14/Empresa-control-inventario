let inventarioEmpresa = [
    {
        nombre: "Juego de Llaves Stanley",
        categoria: "Herramientas Manuales",
        departamento: "Mantenimiento General",
        stock: 25
    },
    {
        nombre: "Taladro Percutor 20V",
        categoria: "Herramientas Eléctricas",
        departamento: "Construcción",
        stock: 14
    },
    {
        nombre: "Casco de Seguridad de Policarbonato",
        categoria: "Implementos de Protección",
        departamento: "Seguridad Industrial",
        stock: 50
    },
    {
        nombre: "Multimetro Digital Profesional",
        categoria: "Equipos de Medición",
        departamento: "Electrónica y Electricidad",
        stock: 8
    },
    {
        nombre: "Arnés de Seguridad Contra Caídas",
        categoria: "Implementos de Protección",
        departamento: "Seguridad Industrial",
        stock: 12
    }
];


const tablaInventario = document.getElementById("tablaInventario");


const txtNombre = document.getElementById("txtNombre");
const txtCategoria = document.getElementById("txtCategoria");
const txtDepartamento = document.getElementById("txtDepartamento");
const txtStock = document.getElementById("txtStock");

const btnAgregar = document.getElementById("btnAgregar");


function mostrarInventario() {
    tablaInventario.innerHTML = "";

   
    inventarioEmpresa.forEach((item) => {
        tablaInventario.innerHTML += `
        <tr>
            <td class="fw-bold">${item.nombre}</td>
            <td>${item.categoria}</td>
            <td>${item.departamento}</td>
            <td><span class="badge bg-secondary fs-6">${item.stock} u.</span></td>
        </tr>
        `;
    });
}


function agregarItem() {
    
    if (txtNombre.value === "" || txtCategoria.value === "" || txtDepartamento.value === "" || txtStock.value === "") {
        alert("Por favor, complete todos los campos del formulario antes de agregar.");
        return;
    }

    
    const nuevoItem = {
        nombre: txtNombre.value,
        categoria: txtCategoria.value,
        departamento: txtDepartamento.value,
        stock: parseInt(txtStock.value) 
    };


    inventarioEmpresa.push(nuevoItem);

   
    txtNombre.value = "";
    txtCategoria.value = "";
    txtDepartamento.value = "";
    txtStock.value = "";

  
    mostrarInventario();
}


mostrarInventario();


btnAgregar.addEventListener("click", agregarItem);