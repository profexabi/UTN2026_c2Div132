/*==========================
    Modelos de ventas
==========================*/
import connection from "../database/db.js";


/////////////////////////////
// Insertamos nueva venta
const insertNewSale = (date, total_price, user_name) => {
    // Insertamos la venta en la tabla 'sales'
    const sql = "INSERT into sales (date, total_price, user_name) values (?, ?, ?)";
    return connection.query(sql, [date, total_price, user_name]);
}

/////////////////////////////
// Insertamos en product_sales
const insertIntoProductSales = (productId, saleId) => {
    const sql = "INSERT INTO product_sales (product_id, sale_id) VALUES (?, ?)";
    return connection.query(sql, [productId, saleId]);
}


/////////////////////////////
// Obtener todas las ventas
const selectAllSales = () => {
    const sql = `
        SELECT
            s.id AS sale_id,
            s.date,
            s.total_price,
            s.user_name,
            GROUP_CONCAT(p.name SEPARATOR ', ') AS products
        FROM sales s
        LEFT JOIN product_sales ps on s.id = ps.sale_id
        LEFT JOIN products p ON ps.product_id = p.id
        GROUP BY s.id
        ORDER BY s.date DESC
    `;

    return connection.query(sql);
}


export default {
    insertNewSale,
    insertIntoProductSales,
    selectAllSales
}