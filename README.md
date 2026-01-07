# Sistema de UI Components con Composición

Sistema completo de componentes de interfaz de usuario implementando el **Patrón Composite** (Patrón de Diseño Estructural).

## 🎯 Características

- ✅ Implementación completa del patrón Composite
- ✅ Componentes hoja (Button, Input, Label, Text, Image, Link)
- ✅ Componentes compuestos (Container, Form, Card, Navigation)
- ✅ Generación de HTML y CSS
- ✅ Operaciones de árbol (add, remove, getChildren)
- ✅ 5 ejemplos de uso completos
- ✅ Sin dependencias externas (JavaScript vanilla)

## 📦 Estructura del Código

```
UIComponent (Clase Base Abstracta)
├── Componentes Hoja (Leaf)
│   ├── Button
│   ├── Input
│   ├── Label
│   ├── Text
│   ├── Image
│   └── Link
│
└── Componentes Compuestos (Composite)
    ├── Container
    ├── Form
    ├── Card
    ├── Navigation
    └── ListItem
```

## 🚀 Cómo Ejecutar

### Opción 1: Ejecutar en Node.js

```bash
# En la terminal de VS Code
node ui-components-system.js
```

Esto mostrará en consola:
- 5 ejemplos diferentes de uso
- HTML generado
- Operaciones sobre el árbol de componentes
- Creará un archivo `ui-components-demo.html`

### Opción 2: Ver resultado visual

Después de ejecutar, abre el archivo generado:
```bash
# Se genera automáticamente:
ui-components-demo.html
```

Abre este archivo en tu navegador para ver el resultado visual con estilos CSS.

## 💡 Ejemplos de Uso

### Ejemplo 1: Crear un botón simple

```javascript
const button = new Button('Click me', 'primary');
console.log(button.render());
// Output: <button class="btn btn-primary">Click me</button>
```

### Ejemplo 2: Crear un contenedor con botones

```javascript
const container = new Container();
container.add(new Button('Guardar', 'success'));
container.add(new Button('Cancelar', 'danger'));
console.log(container.render());
```

### Ejemplo 3: Crear un formulario

```javascript
const form = new Form('/submit', 'POST');

form.add(new Label('Nombre:', 'name'));
form.add(new Input('Tu nombre', 'text'));
form.add(new Button('Enviar', 'primary'));

console.log(form.render());
```

### Ejemplo 4: Crear una tarjeta con contenido

```javascript
const card = new Card('Título de la Tarjeta');
card.add(new Text('Contenido de la tarjeta'));
card.add(new Button('Leer más', 'primary'));

console.log(card.render());
```

### Ejemplo 5: Estructura compleja anidada

```javascript
const page = new Container();

const header = new Container('header');
header.add(new Text('Mi Sitio', 'h1'));

const nav = new Navigation();
nav.add(new ListItem().add(new Link('Inicio', '/')));
nav.add(new ListItem().add(new Link('Acerca', '/about')));

header.add(nav);
page.add(header);

console.log(page.render());
```

## 🔧 Componentes Disponibles

### Componentes Hoja

| Componente | Constructor | Descripción |
|------------|-------------|-------------|
| **Button** | `Button(text, type)` | Botón con tipos: primary, secondary, success, danger |
| **Input** | `Input(placeholder, type)` | Campo de entrada (text, email, password, date) |
| **Label** | `Label(text, forInput)` | Etiqueta para inputs |
| **Text** | `Text(content, tag)` | Texto con etiquetas HTML (p, h1, h2, h3, span) |
| **Image** | `Image(src, alt)` | Imagen |
| **Link** | `Link(text, href)` | Enlace |

### Componentes Compuestos

| Componente | Constructor | Descripción |
|------------|-------------|-------------|
| **Container** | `Container(className)` | Contenedor div genérico |
| **Form** | `Form(action, method)` | Formulario |
| **Card** | `Card(title)` | Tarjeta con título opcional |
| **Navigation** | `Navigation()` | Barra de navegación |
| **ListItem** | `ListItem()` | Item de lista |

## 🎨 Métodos Principales

Todos los componentes heredan de `UIComponent`:

```javascript
// Métodos de todos los componentes
render()              // Genera HTML del componente

// Métodos solo de componentes compuestos
add(component)        // Agrega un hijo (retorna this para encadenar)
remove(component)     // Elimina un hijo
getChildren()         // Retorna array de hijos

// Métodos de gestión de árbol
setParent(parent)     // Establece el padre
getParent()          // Obtiene el padre
```

## 🌳 Operaciones del Árbol

```javascript
const container = new Container();
const btn1 = new Button('Botón 1');
const btn2 = new Button('Botón 2');

// Agregar componentes
container.add(btn1);
container.add(btn2);

// Encadenamiento
container
  .add(new Button('Botón 3'))
  .add(new Button('Botón 4'));

// Obtener hijos
const children = container.getChildren();
console.log(children.length); // 4

// Eliminar componente
container.remove(btn1);

// Verificar padre
console.log(btn2.getParent() === container); // true
```

## 📋 Ventajas del Patrón Composite

1. **Tratamiento Uniforme**: Los objetos individuales y compuestos se tratan de la misma manera
2. **Extensibilidad**: Fácil agregar nuevos tipos de componentes
3. **Estructura Natural**: Representa jerárquicamente los elementos UI
4. **Simplifica el Cliente**: El código cliente no necesita distinguir entre hojas y compuestos
5. **Operaciones Recursivas**: Facilita operaciones sobre todo el árbol

## 🎯 Casos de Uso

- ✅ Sistemas de diseño de componentes
- ✅ Generadores de formularios dinámicos
- ✅ Constructores de páginas drag-and-drop
- ✅ Sistemas de plantillas
- ✅ Frameworks de UI
- ✅ Generadores de documentos HTML

## 🔍 Patrón de Diseño: Composite

El patrón Composite permite:
- Componer objetos en estructuras de árbol
- Tratar objetos individuales y composiciones de manera uniforme
- Simplificar el código del cliente

### UML Simplificado

```
Component (UIComponent)
    ├── Leaf (Button, Input, etc.)
    └── Composite (Container, Form, etc.)
            └── children: Component[]
```

## 📝 Notas Técnicas

- No requiere dependencias externas
- Compatible con Node.js
- Genera HTML5 válido
- CSS responsive incluido
- Encadenamiento de métodos (fluent interface)

## 🐛 Manejo de Errores

Los componentes hoja lanzan errores si intentas:
```javascript
const button = new Button('Test');
button.add(new Text('Algo')); 
// Error: No se puede agregar componentes a un elemento hoja
```

## 📚 Recursos Adicionales

- [Patrón Composite - Refactoring Guru](https://refactoring.guru/design-patterns/composite)
- [Gang of Four Design Patterns](https://en.wikipedia.org/wiki/Design_Patterns)

## 🤝 Personalización

Puedes extender el sistema fácilmente:

```javascript
// Crear tu propio componente hoja
class Checkbox extends UIComponent {
  constructor(label, checked = false) {
    super();
    this.label = label;
    this.checked = checked;
  }

  render() {
    const checkedAttr = this.checked ? ' checked' : '';
    return `<label>
      <input type="checkbox"${checkedAttr}> ${this.label}
    </label>`;
  }
}

// Crear tu propio componente compuesto
class Section extends UIComponent {
  constructor(title) {
    super();
    this.title = title;
    this.children = [];
  }

  add(component) {
    this.children.push(component);
    return this;
  }

  render() {
    const childrenHtml = this.children
      .map(child => child.render())
      .join('\\n');
    return `<section>
      <h2>${this.title}</h2>
      ${childrenHtml}
    </section>`;
  }
}
```

## 📄 Licencia

Código de ejemplo educativo - Libre para usar y modificar

---

**Autor**: Sistema de Componentes UI con Patrón Composite  
**Versión**: 1.0  
**Fecha**: 2024