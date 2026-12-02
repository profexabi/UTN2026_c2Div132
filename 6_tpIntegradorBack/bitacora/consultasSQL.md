Los placeholders (`?`) previenen principalmente los ataques de SQL Injection (inyección SQL).

### ¿Qué es SQL Injection?

Es un ataque en el que un usuario malintencionado introduce código SQL en un campo de entrada para modificar la consulta original y acceder, alterar o eliminar información de la base de datos.

### Ejemplo sin placeholders (inseguro)

javascript

```
const sql = `SELECT * FROM products WHERE products.id = ${id}`;
const [rows] = await connection.query(sql);
```

Si un atacante proporciona como `id`:

sql

```
1 OR 1=1
```

La consulta resultante sería:

sql

```
SELECT * FROM products WHERE products.id = 1 OR 1=1
```

Como `1=1` siempre es verdadero, podría devolver todos los productos.

### Ejemplo con placeholders (seguro)

javascript

```
const sql = "SELECT * FROM products WHERE products.id = ?";
const [rows] = await connection.query(sql, [id]);
```

En este caso, el valor de `id` se envía separado de la estructura de la consulta SQL.

Si el atacante proporciona:

sql

```
1 OR 1=1
```

La base de datos lo interpreta como un valor, no como código SQL ejecutable.

### ¿Qué ventajas ofrecen los placeholders?

- Previenen SQL Injection: evitan que los datos ingresados se interpreten como instrucciones SQL.
- Separan datos de instrucciones: el usuario no puede modificar la estructura de la consulta mediante sus valores.
- Mejoran la seguridad: reducen el riesgo de accesos no autorizados y modificaciones maliciosas en la base de datos.
- Facilitan el mantenimiento: permiten reutilizar consultas con diferentes valores.

En resumen: los placeholders son una de las principales medidas de protección contra SQL Injection. Es una buena práctica utilizarlos siempre que se incorporen valores dinámicos en una consulta SQL.

Una aclaración importante: los placeholders protegen los valores, pero no sirven para parametrizar nombres de tablas o columnas (por ejemplo, `ORDER BY ?`). Esos elementos deben validarse mediante listas de valores permitidos.


---




# Diferencia entre `affectedRows` y `changedRows`
La diferencia entre `affectedRows` y `changedRows` está en qué consideran una fila afectada por un UPDATE en MySQL.

Aunque parecen lo mismo, tienen comportamientos diferentes.

## 1. `affectedRows`

Indica cuántas filas coincidieron con la consulta y fueron afectadas por la operación.

En un `UPDATE`, MySQL normalmente cuenta las filas que realmente cambiaron, aunque este comportamiento puede variar según la configuración del cliente.

## 2. `changedRows`

Indica cuántas filas cambiaron realmente su contenido.

Es decir, si el nuevo valor es igual al valor que ya tenía la columna, esa fila no cuenta como modificada.

## 3. Ejemplo práctico

Imaginemos que tenemos este producto en nuestra base de datos:

js

```js
{
    id: 1,
    name: "Teclado",
    price: 100,
    category: "Perifericos"
}
```

Ahora hacemos un UPDATE:

sql

```sql
UPDATE products
SET name = 'Teclado',
    price = 100,
    category = 'Perifericos'
WHERE id = 1;
```

¿Qué ocurre?

La fila existe y coincide con el `WHERE`, pero no hemos cambiado ningún dato.

| Propiedad | Resultado |
| --- | --- |
| `affectedRows` | 1 |
| `changedRows` | 0 |

Ahora imaginemos que cambiamos el precio:

sql

```sql
UPDATE products
SET price = 150
WHERE id = 1;
```

| Propiedad | Resultado |
| --- | --- |
| `affectedRows` | 1 |
| `changedRows` | 1 |

## 4. ¿Qué deberías utilizar en tu endpoint?

En tu caso, tienes esto:

js

```js
if (result.changedRows === 0) {
    return res.status(404).json({
        message: "No se actualizo el producto"
    });
}
```

Hay un pequeño problema: estás mezclando dos situaciones diferentes:

- El producto no existe.
- El producto existe, pero el usuario envió exactamente los mismos datos.

Si utilizas `changedRows`, ambas situaciones pueden terminar devolviendo un `404`.

Mi recomendación es utilizar `affectedRows` para comprobar si el producto existe.

js

```js
if (result.affectedRows === 0) {
    return res.status(404).json({
        message: "Producto no encontrado"
    });
}
```

Así consigues lo siguiente:

- `affectedRows === 0`: no existe ningún producto con ese ID.
- `affectedRows === 1`: el producto existe, independientemente de si sus datos cambiaron.

Recomendación Para un endpoint REST `PUT`, esta segunda opción suele ser más apropiada: si el producto existe y la petición es válida, puedes responder `200 OK` aunque los datos sean idénticos.

Un detalle importante: si quieres saber si hubo cambios reales, utiliza `changedRows`. Si quieres saber si el registro existe y fue encontrado por el UPDATE, utiliza `affectedRows`.

