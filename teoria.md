



# 📚 Explicación Técnica: App de Calculadora (React)

Este documento explica el funcionamiento de los tres componentes principales de la aplicación y los conceptos de React aplicados en cada uno.

---

## 1. App.jsx (El Orquestador)
Este es el componente principal. Su función es decidir qué se muestra en la pantalla en cada momento.

### Conceptos Clave:
*   **Estado Global del Componente (`useState`)**: Usamos estados booleanos (`showSum`, `showCalculator`) para controlar la visibilidad de las pantallas.
*   **Renderizado Condicional**: Es el uso de `if` dentro del componente. Si `showSum` es verdadero, React "cambia" toda la interfaz por el formulario de suma.
*   **Lógica de Negocio**: Aquí reside la función `sum()`, que procesa los datos de los inputs.

### Funciones Principales:
*   `setShowSum(true/false)`: Funciones que disparan el cambio de pantalla.
*   `setNumberOne/setNumberTwo`: Capturan lo que el usuario escribe en los cuadros de texto.

---

## 2. home.jsx (Navegación y Props)
Es una página de bienvenida simple que sirve como menú principal.

### Conceptos Clave:
*   **Componente Funcional**: Una función simple que devuelve HTML (JSX).
*   **Props (Propiedades)**: Este componente recibe funciones desde `App.jsx` a través de los argumentos `{ onShowSum, onShowCalculator }`.
*   **Comunicación entre componentes**: Cuando haces clic en un botón de `Home`, en realidad estás ejecutando una función que vive en `App.jsx`. Esto se llama "pasar funciones como props".

---

## 3. calculator.jsx (Lógica Compleja y Estado)
Es el componente más avanzado, donde manejamos operaciones matemáticas dinámicas.

### Conceptos Clave:
*   **Componentes Controlados**: Los inputs y botones están vinculados directamente al estado `input`. Lo que ves en pantalla es exactamente lo que hay en el estado.
*   **Manejo de Eventos**: Cada botón tiene un `onClick` que envía un valor específico a las funciones de lógica.
*   **Uso de `try...catch`**: Fundamental para evitar que la aplicación se cierre si el usuario escribe una operación matemática inválida.

### Funciones de Lógica:
1.  **`inputDigit`**: Gestiona la entrada de números, evitando que se acumulen ceros innecesarios al inicio.
2.  **`addOperator`**: Contiene la lógica de validación. Evita que el usuario ponga dos signos seguidos (ej: `5++5`) reemplazando el anterior por el nuevo.
3.  **`calculeResult`**: La función estrella. Usa `new Function()` para transformar un texto (String) en una operación matemática real y devolver el resultado.
4.  **`deleteDigit`**: Usa manipulación de strings (`.slice`) para borrar el último carácter, manteniendo siempre un `0` si la pantalla queda vacía.

---

## 💡 Resumen de Conceptos de React Aprendidos

1.  **JSX**: Escribir HTML dentro de JavaScript.
2.  **Hooks (`useState`)**: La memoria de los componentes.
3.  **Props**: El sistema de mensajería entre padres e hijos.
4.  **Inmutabilidad**: No cambiamos las variables directamente (`input = 5`), sino que usamos funciones seteadoras (`setInput(5)`).






# 📚 Teoría y Conceptos: App de Calculadora (React)

Este documento resume los pilares fundamentales de React aplicados en el desarrollo de este proyecto.

---

## ⚓ 1. Hooks (useState)
Los **Hooks** son funciones especiales de React que permiten a los componentes funcionales manejar el estado y otras características que antes solo estaban disponibles en los componentes de clase.

*   **¿Qué es el Estado?**: Es la "memoria" del componente. Si una variable cambia, React vuelve a renderizar el componente para mostrar el nuevo valor.
*   **Sintaxis**: `const [valor, setValor] = useState(inicial);`
    *   `valor`: La variable que contiene el dato.
    *   `setValor`: La función que usamos para actualizar ese dato.
*   **Uso en el proyecto**: 
    *   En `App.jsx` para navegar entre pantallas (`showSum`, `showCalculator`).
    *   En `calculator.jsx` para guardar lo que se escribe en pantalla (`input`).

---

## 🌓 2. Renderizado Condicional
Es una técnica que permite mostrar diferentes elementos o componentes dependiendo de si se cumple una condición lógica (como un `if` o un operador ternario).

*   **¿Cómo funciona?**: React evalúa una variable de estado y, dependiendo de su valor, decide qué bloque de código JSX retornar.
*   **Aplicación**: 
    ```javascript
    if (showCalculator === true) {
        return <Calculator />; // Solo se muestra si la condición es verdadera
    }
    ```
*   Esto permite simular múltiples "páginas" dentro de una sola aplicación de una sola página (SPA).

---

## 📨 3. Props (Propiedades)
Las **Props** son la forma en que pasamos información de un componente "Padre" a un componente "Hijo". Son como los argumentos de una función.

*   **Comunicación**: En este proyecto, `App.jsx` le pasa funciones a `Home` y `Calculator` para que estos puedan pedirle a la App que cambie de pantalla.
*   **Desestructuración**: Usamos `{ onReturn }` en lugar de `props` para acceder directamente a la propiedad que nos interesa.

---

## 🎮 4. Componentes Controlados
Un componente es "controlado" cuando su valor (como el de un `<input>`) está manejado por el estado de React (`useState`).

*   **Flujo**: El usuario escribe -> Se dispara un evento `onChange` -> Se actualiza el estado -> El estado actualiza lo que el usuario ve en el input.
*   **Ventaja**: El estado de React es la "única fuente de verdad", evitando que el valor del formulario se desincronice del código.

---

## ⚡ 5. Manejo de Errores (Try...Catch)
En programación, es vital anticipar que algo puede salir mal.

*   **`try`**: Intenta ejecutar un bloque de código (como el cálculo matemático).
*   **`catch`**: Si el código dentro de `try` da un error (ej: una operación mal escrita como `5++5`), el programa no se detiene; en su lugar, ejecuta el código dentro de `catch` (donde nosotros mostramos el mensaje "Error").

---

## 🧩 6. Ejecución Dinámica (new Function)
Es una forma moderna de evaluar expresiones matemáticas representadas como texto.
*   Convierte una cadena como `"2+2"` en el resultado numérico `4`.
*   Es preferible sobre `eval()` porque ofrece un entorno un poco más aislado y controlado.


# 🚀 Conceptos Fundamentales de React

Esta guía explica los pilares de React para entender cómo funciona la librería "bajo el capó".

---

## 1. SPA (Single Page Application)
React se usa para crear **SPA**. 
*   **Concepto**: Es una aplicación que carga una sola página HTML y luego actualiza solo las partes necesarias sin recargar todo el navegador.
*   **Ejemplo**: En tu proyecto, cuando cambias de "Home" a "Calculadora", el navegador no se refresca (el circulito de arriba no da vueltas); React simplemente quita un componente y pone otro.

---

## 2. Virtual DOM
El DOM (Document Object Model) es la estructura del HTML que vemos. Manipular el DOM real es lento.
*   **Concepto**: React crea una copia ligera llamada **Virtual DOM**. 
*   **Cómo funciona**: Cuando algo cambia, React compara el Virtual DOM con el real. Solo actualiza los elementos que cambiaron (por ejemplo, solo el número del resultado en tu calculadora), lo que hace que React sea increíblemente rápido.

---

## 3. Componentes Funcionales
En el pasado se usaban clases, pero hoy lo estándar son las funciones.
*   **Concepto**: Un componente es una función de JavaScript que retorna **JSX** (una mezcla de HTML y JS).
*   **Ejemplo**:
    ```javascript
    function Saludo() {
        return <h1>Hola Mundo</h1>;
    }
    ```

---

## 4. Funciones Puras
React espera que tus componentes se comporten como funciones puras.
*   **Concepto**: Una función es pura si siempre devuelve el mismo resultado para los mismos datos de entrada (props) y no causa "efectos secundarios" (como cambiar variables fuera de ella).
*   **Regla**: React asume que si los datos no cambian, el componente no necesita volver a dibujarse.

---

## 5. El Estado (`useState`)
Es el concepto más importante para la interactividad.
*   **Concepto**: El estado es la memoria privada de un componente. Si el estado cambia, el componente se "renderiza" (se vuelve a dibujar).
*   **Ejemplo**:
    ```javascript
    const [contador, setContador] = useState(0);
    // contador: el valor actual
    // setContador: la función para cambiarlo
    ```

---

## 6. Hooks
Son funciones que te permiten "engancharte" a las características de React desde componentes funcionales.
*   **Concepto**: Empiezan con la palabra `use`. 
*   **Ejemplos comunes**: `useState` (para datos), `useEffect` (para acciones que ocurren en ciertos momentos).

---

## 7. Ciclo de Vida en React
Aunque en componentes funcionales no se ve tan directo como en las clases, los componentes pasan por tres fases:
1.  **Montaje**: Cuando el componente aparece en pantalla por primera vez (ej: cuando abres la calculadora).
2.  **Actualización**: Cuando cambian los datos (ej: cuando escribes un número).
3.  **Desmontaje**: Cuando el componente desaparece (ej: cuando vuelves al Home).
*   *Nota*: Hoy en día manejamos esto principalmente con el Hook `useEffect`.

---

## 8. Renderizado Condicional
Es decidir qué mostrar basándose en una condición lógica.
*   **Concepto**: Usamos `if`, `&&` o el operador ternario `? :`.
*   **Ejemplo**:
    ```javascript
    { estaLogueado ? <BotonCerrarSesion /> : <BotonLogin /> }
    ```

---

## 9. Inmutabilidad
En React, nunca debes modificar los datos directamente.
*   **Concepto**: En lugar de hacer `miArreglo.push(1)`, debes crear una **copia** nueva del arreglo que incluya el cambio.
*   **Por qué**: React solo sabe que algo cambió si detecta una "nueva dirección de memoria" del objeto o arreglo.

---

## 10. Props (Propiedades)
Es la forma de pasar datos de padres a hijos (unidireccional).
*   **Concepto**: Las props son de **solo lectura**. El hijo no puede modificarlas, solo leerlas o ejecutar funciones que el padre le envíe.

