# Examen Final – Aplicación Ionic con Login

Este proyecto corresponde al examen final, cuyo objetivo era construir una aplicación móvil híbrida creada con **Ionic + Angular**, utilizando **componentes standalone**, manejo de formularios reactivos, navegación entre pantallas y autenticación mediante una API externa.

---

## Objetivos del Proyecto

1. Crear una aplicación Ionic con:
   - Pantalla de Login
   - Pantalla Home
   - Navegación entre rutas
2. Implementar un formulario reactivo con validaciones.
3. Consumir la API pública **Reqres.in** para validar credenciales.
4. Configurar un **proxy** para evitar problemas de CORS.
5. Subir el proyecto completo a un repositorio de **GitHub**.

---

## Avances logrados

✔ Estructura completa del proyecto Ionic  
✔ Pantalla de Login creada con formularios reactivos  
✔ Servicios creados (AuthService)  
✔ Configuración de rutas usando standalone components  
✔ Proxy configurado correctamente (`proxy.conf.json`)  
✔ Proyecto compilando sin errores críticos  
✔ Subida del proyecto a GitHub  

---

## Problemas encontrados

Durante la implementación del login real con la API Reqres, surgieron estos problemas:

### Error 403 Forbidden  
La API pública **Reqres.in** bloqueó solicitudes provenientes del navegador (CORS), incluso con proxy.  
Esto impidió completar el login real.

### El servidor de desarrollo no aceptaba la redirección por proxy  
A pesar de tener la configuración correcta:
{
  "/api": {
    "target": "https
