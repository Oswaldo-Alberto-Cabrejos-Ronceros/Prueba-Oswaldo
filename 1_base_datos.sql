-- creacion bd
CREATE DATABASE tienda_prueba;

--uso bd
USE tienda_prueba;


-- tabla productos
CREATE TABLE productos (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    precio NUMERIC(10, 2) NOT NULL CHECK (precio >= 0),
    stock INTEGER NOT NULL CHECK (stock >= 0)
);


-- tabla ventas
CREATE TABLE ventas(
	id INT IDENTITY(1,1) PRIMARY KEY,
    producto_id INT NOT NULL,
    cantidad INT NOT NULL CHECK (cantidad > 0),
	fecha DATETIME NOT NULL DEFAULT SYSDATETIME(),
	CONSTRAINT fk_ventas_producto FOREIGN KEY (producto_id) REFERENCES productos (id),
);

-- insertamos informacion para prueba
INSERT INTO productos (nombre, precio, stock)
VALUES
    ('Inka', 4.50, 50),
    ('Coca', 4.50, 40),
    ('Fanta', 4.00, 35);


INSERT INTO ventas (producto_id, cantidad)
VALUES
    (1, 10),
    (2, 6),
    (3, 8);

-- consulta top 3
SELECT TOP 3
    p.id,
    p.nombre,
    SUM(v.cantidad) AS total_unidades,
    SUM(v.cantidad * p.precio) AS monto_total_vendido
FROM ventas v
INNER JOIN productos p ON p.id = v.producto_id
WHERE v.fecha >= DATEADD(MONTH, -1, GETDATE())
GROUP BY p.id, p.nombre
ORDER BY monto_total_vendido DESC;
