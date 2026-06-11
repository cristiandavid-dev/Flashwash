#Proyecto: Flashwash
#Este proyecto es una plataforma web desarrollada para la gestión de servicios de un centro de lavado de vehículos. La aplicación incluye una interfaz de usuario para el inicio de sesión y un panel de control (dashboard) para visualizar los servicios disponibles.

#Estructura del Proyecto
#El proyecto se compone de los siguientes archivos principales:

#index.html: Página principal que contiene el formulario de autenticación para los usuarios y una sección de bienvenida con información promocional.

#dashboard.html: Panel principal al que acceden los usuarios tras iniciar sesión. Muestra una lista de servicios disponibles (Lavado Sencillo, Polichado Completo y Lavado de Motor).

#js/app.js: (Referenciado) Archivo destinado a gestionar la lógica de autenticación y navegación.

#css/styles.css: (Referenciado) Hoja de estilos personalizada para el diseño del sitio.

#Tecnologías Utilizadas
#HTML5: Estructuración del contenido.

#CSS: Framework de diseño utilizado para crear una interfaz moderna, responsiva y estilizada rápidamente.

#JavaScript (ES6): Implementación de lógica de cliente, incluyendo el uso de localStorage para el manejo de sesiones de usuario.

#Características Principales
#Autenticación: El sistema utiliza localStorage para almacenar y validar la sesión del usuario.

#Dashboard Dinámico: La interfaz carga dinámicamente el nombre del usuario logueado en el panel principal.

#Diseño Responsivo: Gracias a Tailwind CSS, la interfaz se adapta a dispositivos móviles y escritorios.

#Cierre de Sesión: Funcionalidad para eliminar la sesión activa y redirigir al usuario de vuelta a la página de inicio.

#Instalación y Ejecución
#Dado que es un proyecto basado en archivos HTML y scripts de CDN, no requiere un proceso de compilación complejo:

#Asegúrate de tener un servidor local (como Live Server en VS Code) o simplemente abre el archivo index.html en tu navegador.

#Asegúrate de que la estructura de carpetas (css/, js/, img/) esté correctamente configurada para que los archivos referenciados carguen adecuadamente.

#Desarrollado como parte de las actividades académicas de ADSO Análisis y Desarrollo de Software-3235901-SENA.