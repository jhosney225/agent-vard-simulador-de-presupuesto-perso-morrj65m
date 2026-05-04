```javascript
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Clase para gestionar el presupuesto
class PresupuestoPersonal {
  constructor() {
    this.ingresos = [];
    this.gastos = [];
    this.mes = new Date().toLocaleString('es-ES', { month: 'long', year: 'numeric' });
  }

  agregarIngreso(concepto, cantidad) {
    this.ingresos.push({ concepto, cantidad: parseFloat(cantidad) });
    console.log(`✓ Ingreso agregado: ${concepto} - $${cantidad}`);
  }

  agregarGasto(concepto, cantidad, categoria = 'General') {
    this.gastos.push({ concepto, cantidad: parseFloat(cantidad), categoria });
    console.log(`✓ Gasto agregado: ${concepto} ($${cantidad}) - Categoría: ${categoria}`);
  }

  calcularTotalIngresos() {
    return this.ingresos.reduce((total, ingreso) => total + ingreso.cantidad, 0);
  }

  calcularTotalGastos() {
    return this.gastos.reduce((total, gasto) => total + gasto.cantidad, 0);
  }

  calcularSaldo() {
    return this.calcularTotalIngresos() - this.calcularTotalGastos();
  }

  obtenerGastosPorCategoria() {
    const categorias = {};
    this.gastos.forEach(gasto => {
      if (!categorias[gasto.categoria]) {
        categorias[gasto.categoria] = 0;
      }
      categorias[gasto.categoria] += gasto.cantidad;
    });
    return categorias;
  }

  mostrarResumen() {
    console.log('\n' + '='.repeat(60));
    console.log(`PRESUPUESTO PERSONAL - ${this.mes.toUpperCase()}`);
    console.log('='.repeat(60));

    console.log('\n📥 INGRESOS:');
    if (this.ingresos.length === 0) {
      console.log('   Sin ingresos registrados');
    } else {
      this.ingresos.forEach(ingreso => {
        console.log(`   • ${ingreso.concepto}: $${ingreso.cantidad.toFixed(2)}`);
      });
    }
    console.log(`   Total Ingresos: $${this.calcularTotalIngresos().toFixed(2)}`);

    console.log('\n📤 GASTOS:');
    if (this.gastos.length === 0) {
      console.log('   Sin gastos registrados');
    } else {
      this.gastos.forEach(gasto => {
        console.log(`   • ${gasto.concepto}: $${gasto.cantidad.toFixed(2)} [${gasto.categoria}]`);
      });
    }
    console.log(`   Total Gastos: $${this.calcularTotalGastos().toFixed(2)}`);

    console.log('\n📊 GASTOS POR CATEGORÍA:');
    const gastosPorCat = this.obtenerGastosPorCategoria();
    if (Object.keys(gastosPorCat).length === 0) {
      console.log('   Sin categorías');
    } else {
      Object.entries(gastosPorCat).forEach(([categoria, total]) => {
        const porcentaje = ((total / this.calcularTotalGastos()) * 100).toFixed(1);
        console.log(`   • ${categoria}: $${total.toFixed(2)} (${porcentaje}%)`);
      });
    }

    const saldo = this.calcularSaldo();
    console.log('\n💰 SALDO:');
    console.log(`   $${saldo.toFixed(2)}`);
    if (saldo >= 0) {
      console.log(`   ✓ Presupuesto positivo - Ahorro: $${saldo.toFixed(2)}`);
    } else {
      console.log(`   ✗ Presupuesto negativo - Déficit: $${Math.abs(saldo).toFixed(2)}`);
    }
    console.log('='.repeat(60) + '\n');
  }

  exportarJSON() {
    const datos = {
      mes: this.mes,
      ingresos: this.ingresos,
      gastos: this.gastos,
      totalIngresos: this.calcularTotalIngresos(),
      totalGastos: this.calcularTotalGastos(),
      saldo: this.calcularSaldo()
    };
    return JSON.stringify(datos, null, 2);
  }
}

// Interfaz de usuario interactiva
class MenuPresupuesto {
  constructor() {
    this.presupuesto = new PresupuestoPersonal();
  }

  pregunta(texto) {
    return new Promise(resolve => rl.question(texto, resolve));
  }

  async mostrarMenu() {
    console.clear();
    console.log('\n╔════════════════════════════════════════════╗');
    console.log('║  SIMULADOR DE PRESUPUESTO PERSONAL MENSUAL ║');
    console.log('╚════════════════════════════════════════════╝\n');
    console.log('1. Agregar Ingreso');
    console.log('2. Agregar Gasto');
    console.log('3. Ver Resumen');
    console.log('4. Exportar a JSON');
    console.log('5. Ejemplo de Datos (Demo)');
    console.log('6. Salir\n');
  }

  async agregarIngresoInteractivo() {
    const concepto = await this.pregunta('Concepto