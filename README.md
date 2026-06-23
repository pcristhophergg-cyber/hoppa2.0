# HOOPPAA v14 · Online vivo + contraseñas iniciales

Versión para Castellón 227 manteniendo interfaz base, logo Aitue, módulos y lógica logística ya trabajada.

## Clave inicial
Todos los usuarios ingresan inicialmente con:

**Castellon227@**

Usuarios disponibles:
- Paul
- Cristóbal
- Gonzalo
- Luis
- Luciano
- Felipe
- Constanza
- José
- Nicol
- Paulina

## Administración de usuarios
En el perfil de **Paul** se agregó el módulo **Usuarios**.

Desde ahí Paul puede:
- Activar/desactivar modo contraseña personal tipo Google.
- Restablecer la clave inicial de cualquier usuario.
- Bloquear o desbloquear usuarios.
- Revisar último ingreso.
- Revisar historial de movimientos.

Cuando el modo contraseña personal está activo, el usuario que entra con la clave inicial debe crear una clave propia. La clave propia no se muestra en pantalla; solo puede restablecerse.

## Cambios incorporados
- Sin solicitudes de muestra.
- Sin despacho ficticio.
- Cerámicos en unidad **M2**.
- Sábado 12:00–13:00 liberado.
- Felipe y Constanza como usuarios separados.
- Solicitudes, despachos, stock, alertas, usuarios y movimientos preparados para sincronización Firestore.
- Historial con usuario, acción, fecha y detalle.

## Online en vivo con Firebase
La app funciona localmente con respaldo en navegador. Para sincronización real entre celulares/computadores:

1. Crear proyecto Firebase.
2. Activar Firestore Database.
3. Copiar la configuración web en `firebase-config.js`.
4. Subir carpeta a GitHub Pages.
5. Usar reglas temporales incluidas en `firestore-rules.txt` para pruebas.

Cuando Firebase esté configurado, todos los perfiles verán en vivo:
- Solicitudes nuevas.
- Cambios de estado.
- Stock actualizado.
- Alertas críticas.
- Cambios de usuarios.
- Historial de movimientos.

## Nota de seguridad
Esta versión usa clave inicial común para facilitar implementación. Para seguridad comercial completa, el siguiente paso recomendado es conectar Firebase Authentication real, con correos y recuperación de contraseña.
