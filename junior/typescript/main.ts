import * as fs from 'fs';

interface TestCase {
  panelW: number;
  panelH: number;
  roofW: number;
  roofH: number;
  expected: number;
}

interface TestData {
  testCases: TestCase[];
}

  // Función para calcular cuántos paneles caben en una área
function basicFitInArea(panelW: number, panelH: number, roofWidth: number, roofHeight: number): number {
  // Si un sólo panel no cabe en el techo, retornar 0
  if (panelW > roofWidth || panelH > roofHeight) {
    return 0;
  }
  // Calcular cuántas columnas de paneles caben en el techo
  const cols = Math.floor(roofWidth / panelW);
  // Calcular cuántas filas de paneles caben en el techo
  const rows = Math.floor(roofHeight / panelH);
  // Calcular el número total de paneles que caben en el techo
  return cols * rows;
};

  // Función para calcular cuántos paneles caben en un área, considerando diferentes orientaciones
  function mixedFitInArea(
    originalPanelW: number, 
    originalPanelH: number, 
    rotatedPanelW: number, 
    rotatedPanelH: number, 
    roofWidth: number, 
    roofHeight: number
  ): number  {
    // Si un sólo panel no cabe en el techo, retornar 0
    if (originalPanelW > roofWidth || originalPanelH > roofHeight) {
      return 0;
    }
    
    // Calcular cuántas columnas de paneles caben en el techo
    const initialColsUsed = Math.floor(roofWidth / originalPanelW);
    // Calcular cuántas filas de paneles caben en el techo
    const initialRowsUsed = Math.floor(roofHeight / originalPanelH);

    // Calcular el número base de paneles que caben en el techo (sin considerar el espacio restante)
    const initialCount = initialColsUsed * initialRowsUsed;
    
    // Calcular el ancho restante después de insertar los paneles principales
    const usedWidth = initialColsUsed * originalPanelW;
    const remainingWidth = roofWidth - usedWidth;
    
    // Contador para espacio restante horizontal
    let secondaryCountHorizontal = 0;
    // Intentar insertar paneles secundarios en el espacio restante horizontal usando la orientación rotada
    // Si el espacio restante horizontal es mayor que el ancho del panel rotado,
    // y la altura del techo es mayor que la altura del panel rotado
    if (remainingWidth >= rotatedPanelW && roofHeight >= rotatedPanelH) {
      // Calcular cuántas columnas de paneles rotados caben en el espacio restante horizontal
      const secondaryCols = Math.floor(remainingWidth / rotatedPanelW);
      // Calcular cuántas filas de paneles rotados caben en el espacio restante horizontal
      const secondaryRows = Math.floor(roofHeight / rotatedPanelH);
      // Calcular el número total de paneles rotados que caben en el espacio restante horizontal
      secondaryCountHorizontal = secondaryCols * secondaryRows;
    }
    
    // Calcular la altura restante después de usar los paneles principales
    const usedHeight = initialRowsUsed * originalPanelH;
    const remainingHeight = roofHeight - usedHeight;
    
    // Contador para espacio restante vertical
    let secondaryCountVertical = 0;
    // Intentar insertar paneles secundarios en el espacio restante vertical usando la orientación rotada
    // Si el espacio restante vertical es mayor que la altura del panel rotado,
    // y el ancho del techo es mayor que el ancho del panel rotado
    if (roofWidth >= rotatedPanelW && remainingHeight >= rotatedPanelH) {
      // Calcular cuántas columnas de paneles rotados caben en el espacio restante vertical
      const secondaryCols = Math.floor(roofWidth / rotatedPanelW);
      // Calcular cuántas filas de paneles rotados caben en el espacio restante vertical
      const secondaryRows = Math.floor(remainingHeight / rotatedPanelH);
      // Calcular el número total de paneles rotados que caben en el espacio restante vertical
      secondaryCountVertical = secondaryCols * secondaryRows;
    }
    
    // Retornar el número total de paneles que caben en el techo
    // Sumando el conteo inicial con el segundo conteo por el espacio restante horizontal o vertical
    return initialCount + Math.max(secondaryCountHorizontal, secondaryCountVertical);
  };

function calculatePanels(
  smallWidth: number,
  smallHeight: number,
  roofWidth: number,
  roofHeight: number
): number {
  // Validar inputs
  if (roofWidth <= 0 || roofHeight <= 0 || smallWidth <= 0 || smallHeight <= 0) {
    throw new Error("All dimensions must be greater than 0");
  }
  
  // Probar conteos sin mezcla de rotaciones
  // const normalFit = basicFitInArea(smallWidth, smallHeight, roofWidth, roofHeight);
  // const rotatedFit = basicFitInArea(smallHeight, smallWidth, roofWidth, roofHeight);

  // console.log("Paneles en orientación normal: ", normalFit);
  // console.log("Paneles en orientación rotada: ", rotatedFit);
  
  // Probar conteos con mezcla de rotaciones
  const mixed1 = mixedFitInArea(smallWidth, smallHeight, smallHeight, smallWidth, roofWidth, roofHeight);
  const mixed2 = mixedFitInArea(smallHeight, smallWidth, smallWidth, smallHeight, roofWidth, roofHeight);
  
  // Retornar el conteo máximo
  return Math.max(mixed1, mixed2);
}

function main(): void {
  console.log("🐕 Wuuf wuuf wuuf 🐕");
  console.log("================================\n");
  
  runTests();
}

function runTests(): void {
  const data: TestData = JSON.parse(fs.readFileSync('test_cases.json', 'utf-8'));
  const testCases = data.testCases;
  
  console.log("Corriendo tests:");
  console.log("-------------------");
  
  testCases.forEach((test: TestCase, index: number) => {
    const result = calculatePanels(test.panelW, test.panelH, test.roofW, test.roofH);
    const passed = result === test.expected;
    
    console.log(`Test ${index + 1}:`);
    console.log(`  Panels: ${test.panelW}x${test.panelH}, Roof: ${test.roofW}x${test.roofH}`);
    console.log(`  Expected: ${test.expected}, Got: ${result}`);
    console.log(`  Status: ${passed ? "✅ PASSED" : "❌ FAILED"}\n`);
  });
}

main();
