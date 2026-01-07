// ============================================
// SISTEMA DE UI COMPONENTS CON COMPOSICIÓN
// Implementación del Patrón Composite
// ============================================

// Clase base abstracta para todos los componentes UI
class UIComponent {
  constructor() {
    this.parent = null;
  }

  render() {
    throw new Error('El método render() debe ser implementado en la subclase');
  }

  add(component) {
    throw new Error('No se puede agregar componentes a un elemento hoja');
  }

  remove(component) {
    throw new Error('No se puede remover componentes de un elemento hoja');
  }

  getChildren() {
    return [];
  }

  setParent(parent) {
    this.parent = parent;
  }

  getParent() {
    return this.parent;
  }
}

// ============================================
// COMPONENTES HOJA (Leaf Components)
// ============================================

class Button extends UIComponent {
  constructor(text, type = 'primary') {
    super();
    this.text = text;
    this.type = type;
  }

  render() {
    return `<button class="btn btn-${this.type}">${this.text}</button>`;
  }
}

class Input extends UIComponent {
  constructor(placeholder, type = 'text') {
    super();
    this.placeholder = placeholder;
    this.type = type;
  }

  render() {
    return `<input type="${this.type}" placeholder="${this.placeholder}" class="input-field" />`;
  }
}

class Label extends UIComponent {
  constructor(text, forInput = '') {
    super();
    this.text = text;
    this.forInput = forInput;
  }

  render() {
    return `<label for="${this.forInput}" class="label">${this.text}</label>`;
  }
}

class Text extends UIComponent {
  constructor(content, tag = 'p') {
    super();
    this.content = content;
    this.tag = tag;
  }

  render() {
    return `<${this.tag} class="text">${this.content}</${this.tag}>`;
  }
}

class Image extends UIComponent {
  constructor(src, alt = '') {
    super();
    this.src = src;
    this.alt = alt;
  }

  render() {
    return `<img src="${this.src}" alt="${this.alt}" class="image" />`;
  }
}

class Link extends UIComponent {
  constructor(text, href = '#') {
    super();
    this.text = text;
    this.href = href;
  }

  render() {
    return `<a href="${this.href}" class="link">${this.text}</a>`;
  }
}

// ============================================
// COMPONENTES COMPUESTOS (Composite Components)
// ============================================

class Container extends UIComponent {
  constructor(className = '') {
    super();
    this.children = [];
    this.className = className;
  }

  add(component) {
    this.children.push(component);
    component.setParent(this);
    return this; // Permite encadenamiento
  }

  remove(component) {
    const index = this.children.indexOf(component);
    if (index > -1) {
      this.children.splice(index, 1);
      component.setParent(null);
    }
    return this;
  }

  getChildren() {
    return this.children;
  }

  render() {
    const childrenHtml = this.children
      .map(child => child.render())
      .join('\n    ');
    
    const classAttr = this.className ? ` class="${this.className}"` : '';
    return `<div${classAttr}>\n    ${childrenHtml}\n  </div>`;
  }
}

class Form extends UIComponent {
  constructor(action = '#', method = 'POST') {
    super();
    this.children = [];
    this.action = action;
    this.method = method;
  }

  add(component) {
    this.children.push(component);
    component.setParent(this);
    return this;
  }

  remove(component) {
    const index = this.children.indexOf(component);
    if (index > -1) {
      this.children.splice(index, 1);
      component.setParent(null);
    }
    return this;
  }

  getChildren() {
    return this.children;
  }

  render() {
    const childrenHtml = this.children
      .map(child => child.render())
      .join('\n    ');
    
    return `<form action="${this.action}" method="${this.method}" class="form">\n    ${childrenHtml}\n  </form>`;
  }
}

class Card extends UIComponent {
  constructor(title = '') {
    super();
    this.children = [];
    this.title = title;
  }

  add(component) {
    this.children.push(component);
    component.setParent(this);
    return this;
  }

  remove(component) {
    const index = this.children.indexOf(component);
    if (index > -1) {
      this.children.splice(index, 1);
      component.setParent(null);
    }
    return this;
  }

  getChildren() {
    return this.children;
  }

  render() {
    const titleHtml = this.title ? `<div class="card-title">${this.title}</div>\n    ` : '';
    const childrenHtml = this.children
      .map(child => child.render())
      .join('\n    ');
    
    return `<div class="card">\n    ${titleHtml}${childrenHtml}\n  </div>`;
  }
}

class Navigation extends UIComponent {
  constructor() {
    super();
    this.children = [];
  }

  add(component) {
    this.children.push(component);
    component.setParent(this);
    return this;
  }

  remove(component) {
    const index = this.children.indexOf(component);
    if (index > -1) {
      this.children.splice(index, 1);
      component.setParent(null);
    }
    return this;
  }

  getChildren() {
    return this.children;
  }

  render() {
    const childrenHtml = this.children
      .map(child => child.render())
      .join('\n      ');
    
    return `<nav class="navigation">\n    <ul class="nav-list">\n      ${childrenHtml}\n    </ul>\n  </nav>`;
  }
}

class ListItem extends UIComponent {
  constructor() {
    super();
    this.children = [];
  }

  add(component) {
    this.children.push(component);
    component.setParent(this);
    return this;
  }

  remove(component) {
    const index = this.children.indexOf(component);
    if (index > -1) {
      this.children.splice(index, 1);
      component.setParent(null);
    }
    return this;
  }

  getChildren() {
    return this.children;
  }

  render() {
    const childrenHtml = this.children
      .map(child => child.render())
      .join(' ');
    
    return `<li class="list-item">${childrenHtml}</li>`;
  }
}

// ============================================
// GENERADOR DE CSS
// ============================================

function generateCSS() {
  return `
/* Estilos base para el sistema de componentes */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #f5f5f5;
  padding: 20px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 20px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s ease;
  margin: 5px;
}

.btn-primary {
  background-color: #007bff;
  color: white;
}

.btn-primary:hover {
  background-color: #0056b3;
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background-color: #545b62;
}

.btn-success {
  background-color: #28a745;
  color: white;
}

.btn-success:hover {
  background-color: #218838;
}

.btn-danger {
  background-color: #dc3545;
  color: white;
}

.btn-danger:hover {
  background-color: #c82333;
}

.input-field {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  width: 100%;
  margin: 5px 0;
}

.input-field:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 3px rgba(0,123,255,0.1);
}

.label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
  color: #555;
}

.text {
  margin: 10px 0;
  color: #333;
}

.image {
  max-width: 100%;
  height: auto;
  border-radius: 4px;
  margin: 10px 0;
}

.link {
  color: #007bff;
  text-decoration: none;
  transition: color 0.3s ease;
}

.link:hover {
  color: #0056b3;
  text-decoration: underline;
}

.form {
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
  margin: 10px 0;
}

.card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  padding: 20px;
  margin: 10px 0;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.card-title {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 15px;
  color: #333;
  border-bottom: 2px solid #007bff;
  padding-bottom: 10px;
}

.navigation {
  background-color: #333;
  border-radius: 8px;
  padding: 10px;
  margin: 10px 0;
}

.nav-list {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.list-item {
  padding: 5px 10px;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 30px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.footer {
  background-color: #333;
  color: white;
  padding: 20px;
  border-radius: 8px;
  margin-top: 20px;
  text-align: center;
}

.sidebar {
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #007bff;
}

.form-group {
  margin-bottom: 15px;
}

@media (max-width: 768px) {
  .container {
    padding: 10px;
  }
  
  .nav-list {
    flex-direction: column;
  }
}
`;
}

// ============================================
// GENERADOR DE HTML COMPLETO
// ============================================

function generateHTMLPage(bodyContent) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sistema de UI Components - Patrón Composite</title>
  <style>
    ${generateCSS()}
  </style>
</head>
<body>
  ${bodyContent}
</body>
</html>`;
}

// ============================================
// EJEMPLOS DE USO
// ============================================

console.log('='.repeat(60));
console.log('SISTEMA DE UI COMPONENTS CON COMPOSICIÓN');
console.log('Implementación del Patrón Composite');
console.log('='.repeat(60));
console.log();

// EJEMPLO 1: Sitio web completo con header, contenido y footer
console.log('EJEMPLO 1: Sitio Web Completo');
console.log('-'.repeat(60));

const page = new Container();

// Header con navegación
const header = new Container('header');
const nav = new Navigation();
const navItem1 = new ListItem().add(new Link('Inicio', '/'));
const navItem2 = new ListItem().add(new Link('Productos', '/productos'));
const navItem3 = new ListItem().add(new Link('Contacto', '/contacto'));

nav.add(navItem1).add(navItem2).add(navItem3);
header.add(new Text('Mi Sitio Web', 'h1')).add(nav);

// Contenido principal con cards
const mainContent = new Container('container');

const card1 = new Card('Bienvenido');
card1.add(new Text('Este es un sistema de componentes UI usando el patrón Composite.'));
card1.add(new Button('Leer más', 'primary'));

const card2 = new Card('Características');
card2.add(new Text('✓ Componentes reutilizables'));
card2.add(new Text('✓ Estructura jerárquica'));
card2.add(new Text('✓ Fácil de mantener'));

mainContent.add(card1).add(card2);

// Sidebar con formulario
const sidebar = new Container('sidebar');
const contactForm = new Form('/contact', 'POST');

const formGroup1 = new Container('form-group');
formGroup1.add(new Label('Nombre:', 'name'));
formGroup1.add(new Input('Ingresa tu nombre', 'text'));

const formGroup2 = new Container('form-group');
formGroup2.add(new Label('Email:', 'email'));
formGroup2.add(new Input('tu@email.com', 'email'));

const formGroup3 = new Container('form-group');
formGroup3.add(new Button('Enviar', 'success'));
formGroup3.add(new Button('Cancelar', 'secondary'));

contactForm.add(formGroup1).add(formGroup2).add(formGroup3);
sidebar.add(new Text('Contáctanos', 'h3')).add(contactForm);

// Footer
const footer = new Container('footer');
footer.add(new Text('© 2024 Mi Sitio Web. Todos los derechos reservados.'));
footer.add(new Link('Política de Privacidad', '/privacidad'));
footer.add(new Text(' | '));
footer.add(new Link('Términos de Uso', '/terminos'));

// Ensamblar página completa
page.add(header).add(mainContent).add(sidebar).add(footer);

console.log(page.render());
console.log();

// EJEMPLO 2: Panel de administración
console.log('EJEMPLO 2: Panel de Administración');
console.log('-'.repeat(60));

const dashboard = new Container();

const dashboardHeader = new Container('header');
dashboardHeader.add(new Text('Panel de Control', 'h1'));
dashboardHeader.add(new Button('Cerrar Sesión', 'danger'));

const statsContainer = new Container('container');

const stat1 = new Card('Usuarios Activos');
stat1.add(new Text('1,234', 'h2'));
stat1.add(new Text('↑ 12% vs mes anterior'));

const stat2 = new Card('Ventas del Mes');
stat2.add(new Text('$45,678', 'h2'));
stat2.add(new Text('↑ 8% vs mes anterior'));

const stat3 = new Card('Pedidos Pendientes');
stat3.add(new Text('89', 'h2'));
stat3.add(new Text('↓ 5% vs mes anterior'));

statsContainer.add(stat1).add(stat2).add(stat3);

dashboard.add(dashboardHeader).add(statsContainer);

console.log(dashboard.render());
console.log();

// EJEMPLO 3: Formulario de registro complejo
console.log('EJEMPLO 3: Formulario de Registro');
console.log('-'.repeat(60));

const registrationPage = new Container();

const regHeader = new Container('header');
regHeader.add(new Text('Crear Cuenta', 'h1'));
regHeader.add(new Text('Únete a nuestra comunidad'));

const registrationForm = new Form('/register', 'POST');

const personalInfo = new Card('Información Personal');
personalInfo.add(new Label('Nombre Completo:', 'fullname'));
personalInfo.add(new Input('Juan Pérez', 'text'));
personalInfo.add(new Label('Fecha de Nacimiento:', 'birthdate'));
personalInfo.add(new Input('', 'date'));

const accountInfo = new Card('Información de Cuenta');
accountInfo.add(new Label('Correo Electrónico:', 'email'));
accountInfo.add(new Input('correo@ejemplo.com', 'email'));
accountInfo.add(new Label('Contraseña:', 'password'));
accountInfo.add(new Input('', 'password'));
accountInfo.add(new Label('Confirmar Contraseña:', 'confirm-password'));
accountInfo.add(new Input('', 'password'));

const buttonGroup = new Container();
buttonGroup.add(new Button('Registrarse', 'success'));
buttonGroup.add(new Button('Ya tengo cuenta', 'secondary'));

registrationForm.add(personalInfo).add(accountInfo).add(buttonGroup);
registrationPage.add(regHeader).add(registrationForm);

console.log(registrationPage.render());
console.log();

// EJEMPLO 4: Demostración de operaciones de árbol
console.log('EJEMPLO 4: Operaciones con el Árbol de Componentes');
console.log('-'.repeat(60));

const testContainer = new Container('test-container');
const btn1 = new Button('Botón 1');
const btn2 = new Button('Botón 2');
const btn3 = new Button('Botón 3');

testContainer.add(btn1).add(btn2).add(btn3);

console.log('Contenedor con 3 botones:');
console.log(testContainer.render());
console.log();

console.log('Eliminando el Botón 2...');
testContainer.remove(btn2);
console.log(testContainer.render());
console.log();

console.log('Información del árbol:');
console.log(`Número de hijos: ${testContainer.getChildren().length}`);
console.log(`Padre del btn1: ${btn1.getParent()?.constructor.name || 'ninguno'}`);
console.log();

// EJEMPLO 5: Generar archivo HTML completo
console.log('EJEMPLO 5: Generación de Página HTML Completa');
console.log('-'.repeat(60));

const fullPage = generateHTMLPage(page.render());
console.log('HTML completo generado (primeras 500 caracteres):');
console.log(fullPage.substring(0, 500) + '...');
console.log();

// Guardar el HTML en un archivo
const fs = require('fs');
const outputPath = '/home/claude/ui-components-demo.html';

try {
  fs.writeFileSync(outputPath, fullPage);
  console.log(`✓ Archivo HTML generado exitosamente en: ${outputPath}`);
  console.log('  Ábrelo en un navegador para ver el resultado visual.');
} catch (error) {
  console.error('Error al guardar el archivo:', error.message);
}

console.log();
console.log('='.repeat(60));
console.log('VENTAJAS DEL PATRÓN COMPOSITE:');
console.log('='.repeat(60));
console.log('✓ Tratamiento uniforme de objetos individuales y compuestos');
console.log('✓ Fácil agregar nuevos tipos de componentes');
console.log('✓ Estructura jerárquica natural para UI');
console.log('✓ Simplifica el código cliente');
console.log('✓ Facilita operaciones recursivas sobre el árbol');
console.log('='.repeat(60));