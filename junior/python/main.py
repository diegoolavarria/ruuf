from typing import List, Tuple, Dict
import json


# Función para calcular cuántos paneles caben en una área
def basic_fit_in_area(panel_w: int, panel_h: int, roof_width: int, roof_height: int) -> int:
    # Si un sólo panel no cabe en el techo, retornar 0
    if panel_w > roof_width or panel_h > roof_height:
        return 0
    # Calcular cuántas columnas de paneles caben en el techo
    cols = roof_width // panel_w
    # Calcular cuántas filas de paneles caben en el techo
    rows = roof_height // panel_h
    # Calcular el número total de paneles que caben en el techo
    return cols * rows


# Función para calcular cuántos paneles caben en un área, considerando diferentes orientaciones
def mixed_fit_in_area(
    original_panel_w: int,
    original_panel_h: int,
    rotated_panel_w: int,
    rotated_panel_h: int,
    roof_width: int,
    roof_height: int
) -> int:
    # Si un sólo panel no cabe en el techo, retornar 0
    if original_panel_w > roof_width or original_panel_h > roof_height:
        return 0
    
    # Calcular cuántas columnas de paneles caben en el techo
    initial_cols_used = roof_width // original_panel_w
    # Calcular cuántas filas de paneles caben en el techo
    initial_rows_used = roof_height // original_panel_h

    # Calcular el número base de paneles que caben en el techo (sin considerar el espacio restante)
    initial_count = initial_cols_used * initial_rows_used
    
    # Calcular el ancho restante después de insertar los paneles principales
    used_width = initial_cols_used * original_panel_w
    remaining_width = roof_width - used_width
    
    # Contador para espacio restante horizontal
    secondary_count_horizontal = 0
    # Intentar insertar paneles secundarios en el espacio restante horizontal usando la orientación rotada
    # Si el espacio restante horizontal es mayor que el ancho del panel rotado,
    # y la altura del techo es mayor que la altura del panel rotado
    if remaining_width >= rotated_panel_w and roof_height >= rotated_panel_h:
        # Calcular cuántas columnas de paneles rotados caben en el espacio restante horizontal
        secondary_cols = remaining_width // rotated_panel_w
        # Calcular cuántas filas de paneles rotados caben en el espacio restante horizontal
        secondary_rows = roof_height // rotated_panel_h
        # Calcular el número total de paneles rotados que caben en el espacio restante horizontal
        secondary_count_horizontal = secondary_cols * secondary_rows
    
    # Calcular la altura restante después de usar los paneles principales
    used_height = initial_rows_used * original_panel_h
    remaining_height = roof_height - used_height
    
    # Contador para espacio restante vertical
    secondary_count_vertical = 0
    # Intentar insertar paneles secundarios en el espacio restante vertical usando la orientación rotada
    # Si el espacio restante vertical es mayor que la altura del panel rotado,
    # y el ancho del techo es mayor que el ancho del panel rotado
    if roof_width >= rotated_panel_w and remaining_height >= rotated_panel_h:
        # Calcular cuántas columnas de paneles rotados caben en el espacio restante vertical
        secondary_cols = roof_width // rotated_panel_w
        # Calcular cuántas filas de paneles rotados caben en el espacio restante vertical
        secondary_rows = remaining_height // rotated_panel_h
        # Calcular el número total de paneles rotados que caben en el espacio restante vertical
        secondary_count_vertical = secondary_cols * secondary_rows
    
    # Retornar el número total de paneles que caben en el techo
    # Sumando el conteo inicial con el segundo conteo por el espacio restante horizontal o vertical
    return initial_count + max(secondary_count_horizontal, secondary_count_vertical)


def calculate_panels(panel_width: int, panel_height: int, 
                    roof_width: int, roof_height: int) -> int:
    # Validar inputs
    if roof_width <= 0 or roof_height <= 0 or panel_width <= 0 or panel_height <= 0:
        raise ValueError("All dimensions must be greater than 0")
    
    # Probar conteos con mezcla de rotaciones
    mixed1 = mixed_fit_in_area(panel_width, panel_height, panel_height, panel_width, roof_width, roof_height)
    mixed2 = mixed_fit_in_area(panel_height, panel_width, panel_width, panel_height, roof_width, roof_height)
    
    # Retornar el conteo máximo
    return max(mixed1, mixed2)


def run_tests() -> None:
    with open('test_cases.json', 'r') as f:
        data = json.load(f)
        test_cases: List[Dict[str, int]] = [
            {
                "panel_w": test["panelW"],
                "panel_h": test["panelH"],
                "roof_w": test["roofW"],
                "roof_h": test["roofH"],
                "expected": test["expected"]
            }
            for test in data["testCases"]
        ]
    
    print("Corriendo tests:")
    print("-------------------")
    
    for i, test in enumerate(test_cases, 1):
        result = calculate_panels(
            test["panel_w"], test["panel_h"], 
            test["roof_w"], test["roof_h"]
        )
        passed = result == test["expected"]
        
        print(f"Test {i}:")
        print(f"  Panels: {test['panel_w']}x{test['panel_h']}, "
              f"Roof: {test['roof_w']}x{test['roof_h']}")
        print(f"  Expected: {test['expected']}, Got: {result}")
        print(f"  Status: {'✅ PASSED' if passed else '❌ FAILED'}\n")


def main() -> None:
    print("🐕 Wuuf wuuf wuuf 🐕")
    print("================================\n")
    
    run_tests()


if __name__ == "__main__":
    main()
