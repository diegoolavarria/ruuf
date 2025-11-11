# Tarea Dev Junior - Ruuf

## 🎯 Objetivo

El objetivo de este ejercicio es poder entender tus habilidades como programador/a, la forma en que planteas un problema, cómo los resuelves y finalmente cómo comunicas tu forma de razonar y resultados.

## 🛠️ Problema

El problema a resolver consiste en encontrar la máxima cantidad de rectángulos de dimensiones "a" y "b" (paneles solares) que caben dentro de un rectángulo de dimensiones "x" e "y" (techo).

## 🚀 Cómo Empezar

### Opción 1: Solución en TypeScript
```bash
cd typescript
npm install
npm start
```

La solución en TypeScript muestra una solución que considera la posibilidad de rotar los paneles para poder optimizar el uso del área disponible en el techo.

La solución considera dos orientaciones iniciales de los paneles para calcular cuántos podrían caber, y posteriormente usar tanto el ancho como el alto del área restante del techo para determinar si caben más paneles con una rotación de 90º grados.

Para ambas orientaciones, sigue los siguientes pasos:

1. Se calcula cuántos paneles caben en el área, y se guarda este valor como valor inicial.
2. Si queda ancho restante, rotar las dimensiones de los paneles y calcular cuántos cabrían.
3. Si queda alto restante, usar las nuevas dimensiones de los paneles y calcular cuántos cabrían.
4. Considerando que puede haber ancho o alto restante, se retorna el valor inicial + la cantidad de paneles que caben en el alto o ancho restante correspondiente.

Como se hace el cálculo dos veces, cada uno según la orientación aplicada a los paneles, se retorna como solución la cantidad mayor.

### Opción 2: Solución en Python
```bash
cd python
python3 main.py
```

La solución en Python es la misma que la usada en TypeScript. Muestra una solución que considera la posibilidad de rotar los paneles para poder optimizar el uso del área disponible en el techo.

La solución considera dos orientaciones iniciales de los paneles para calcular cuántos podrían caber, y posteriormente usar tanto el ancho como el alto del área restante del techo para determinar si caben más paneles con una rotación de 90º grados.

Para ambas orientaciones, sigue los siguientes pasos:

1. Se calcula cuántos paneles caben en el área, y se guarda este valor como valor inicial.
2. Si queda ancho restante, rotar las dimensiones de los paneles y calcular cuántos cabrían.
3. Si queda alto restante, usar las nuevas dimensiones de los paneles y calcular cuántos cabrían.
4. Considerando que puede haber ancho o alto restante, se retorna el valor inicial + la cantidad de paneles que caben en el alto o ancho restante correspondiente.

Como se hace el cálculo dos veces, cada uno según la orientación aplicada a los paneles, se retorna como solución la cantidad mayor.

## ✅ Casos de Prueba

Tu solución debe pasar los siguientes casos de prueba:
- Paneles 1x2 y techo 2x4 ⇒ Caben 4
- Paneles 1x2 y techo 3x5 ⇒ Caben 7
- Paneles 2x2 y techo 1x10 ⇒ Caben 0

---

## 📝 Tu Solución

https://youtu.be/558GwZk7C1s
