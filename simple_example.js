// ============================================
// EJEMPLOS SIMPLES - UI COMPONENTS
// ============================================

// NOTA: Este archivo requiere las clases del archivo principal
// Ejecuta primero: node ui-components-system.js

console.log('\n' + '='.repeat(60));
console.log('EJEMPLOS PRÁCTICOS DE UI COMPONENTS');
console.log('='.repeat(60) + '\n');

// ============================================
// EJEMPLO 1: Botón Simple
// ============================================

console.log('EJEMPLO 1: Botón Simple');
console.log('-'.repeat(60));

const simpleButton = new Button('Click Me', 'primary');
console.log(simpleButton.render());
console.log();

// ============================================
// EJEMPLO 2: Formulario de Contacto
// ============================================

console.log('EJEMPLO 2: Formulario de Contacto');
console.log('-'.repeat(60));

const contactForm = new Form('/contact', 'POST');

contactForm.add(new Label('Nombre:', 'name'));
contactForm.add(new Input('Tu nombre', 'text'));

contactForm.add(new Label('Email:', 'email'));
contactForm.add(new Input('tu@email.com', 'email'));

contactForm.add(new Label('Mensaje:', 'message'));
contactForm.add(new Input('Tu mensaje...', 'text'));

contactForm.add(new Button('Enviar', 'success'));

console.log(contactForm.render());
console.log();

// ============================================
// EJEMPLO 3: Tarjeta de Perfil
// ============================================

console.log('EJEMPLO 3: Tarjeta de Perfil');
console.log('-'.repeat(60));

const profileCard = new Card('Usuario Premium');
profileCard.add(new Text('Juan Pérez', 'h3'));
profileCard.add(new Text('Desarrollador Full Stack'));
profileCard.add(new Text('📧 juan@ejemplo.com'));
profileCard.add(new Button('Ver Perfil', 'primary'));
profileCard.add(new Button('Mensaje', 'secondary'));

console.log(profileCard.render());
console.log();

// ============================================
// EJEMPLO 4: Navegación
// ============================================

console.log('EJEMPLO 4: Navegación');
console.log('-'.repeat(60));

const mainNav = new Navigation();
mainNav.add(new ListItem().add(new Link('Inicio', '/')));
mainNav.add(new ListItem().add(new Link('Productos', '/products')));
mainNav.add(new ListItem().add(new Link('Blog', '/blog')));
mainNav.add(new ListItem().add(new Link('Contacto', '/contact')));

console.log(mainNav.render());
console.log();

// ============================================
// EJEMPLO 5: Composición Compleja
// ============================================

console.log('EJEMPLO 5: Composición Compleja');
console.log('-'.repeat(60));

const complexPage = new Container();

const header = new Container('header');
header.add(new Text('Mi Aplicación', 'h1'));
header.add(mainNav);

const content = new Container('container');
content.add(profileCard);
content.add(contactForm);

const footer = new Container('footer');
footer.add(new Text('© 2024 Mi Aplicación'));

complexPage.add(header).add(content).add(footer);

console.log(complexPage.render());
console.log();

console.log('='.repeat(60));
console.log('✓ Ejemplos completados exitosamente');
console.log('='.repeat(60));