// ============================================
// DASHBOARD TECHZONE
// Autor: Alan
// Biblioteca: Chart.js
// ============================================


// ============================================
// GRÁFICA 1
// VENTAS POR MES
// ============================================

const ventasMes = document.getElementById('ventasMes');

new Chart(ventasMes, {

    type: 'bar',

    data: {

        labels: [

            'Enero',
            'Febrero',
            'Marzo',
            'Abril',
            'Mayo',
            'Junio'

        ],

        datasets: [{

            label: 'Ventas ($)',

            data: [

                441700,
                367350,
                963650,
                628450,
                1506600,
                687800

            ],

            backgroundColor: [

                '#3498db',
                '#2ecc71',
                '#f39c12',
                '#9b59b6',
                '#e74c3c',
                '#1abc9c'

            ],

            borderRadius: 8

        }]

    },

    options: {

        responsive: true,

        plugins: {

            legend: {

                display: false

            }

        }

    }

});


// ============================================
// GRÁFICA 2
// VENTAS POR SUCURSAL
// ============================================

const ventasSucursal = document.getElementById('ventasSucursal');

new Chart(ventasSucursal, {

    type: 'pie',

    data: {

        labels: [

            'Centro',
            'Norte',
            'Sur'

        ],

        datasets: [{

            data: [

                55,
                28,
                17

            ],

            backgroundColor: [

                '#3498db',
                '#2ecc71',
                '#f39c12'

            ]

        }]

    }

});

// ============================================
// GRÁFICA 3
// PRODUCTOS MÁS VENDIDOS
// ============================================

const productos = document.getElementById('productos');

new Chart(productos, {

    type: 'bar',

    data: {

        labels: [

            'iPhone 15',
            'Laptop HP',
            'Samsung Galaxy',
            'iPad',
            'Audífonos'

        ],

        datasets: [{

            label: 'Cantidad vendida',

            data: [

                85,
                62,
                54,
                40,
                35

            ],

            backgroundColor: '#36A2EB',

            borderRadius: 8

        }]

    },

    options: {

        responsive: true,

        plugins: {

            legend: {

                display: false

            }

        }

    }

});


// ============================================
// GRÁFICA 4
// INGRESOS POR CATEGORÍA
// ============================================

const categorias = document.getElementById('categorias');

new Chart(categorias, {

    type: 'bar',

    data: {

        labels: [

            'Celulares',
            'Laptops',
            'Tablets',
            'Accesorios'

        ],

        datasets: [{

            label: 'Ingresos',

            data: [

                2200000,
                1400000,
                650000,
                345550

            ],

            backgroundColor: [

                '#FF6384',
                '#36A2EB',
                '#FFCE56',
                '#4BC0C0'

            ],

            borderRadius:8

        }]

    },

    options: {

        responsive:true,

        plugins:{

            legend:{

                display:false

            }

        }

    }

});


// ============================================
// GRÁFICA 5
// MÉTODOS DE PAGO
// ============================================

const pagos = document.getElementById('pagos');

new Chart(pagos, {

    type:'doughnut',

    data:{

        labels:[

            'Tarjeta',
            'Efectivo',
            'Transferencia'

        ],

        datasets:[{

            data:[

                60,
                25,
                15

            ],

            backgroundColor:[

                '#4CAF50',
                '#FFC107',
                '#2196F3'

            ]

        }]

    },

    options:{

        responsive:true

    }

});