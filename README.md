🔹 Database Schema Explanation

This project uses two tables: Suppliers and Inventory to model a real-world supplier–product relationship.

1. Suppliers Table

Stores information about suppliers.

Fields:

id (Primary Key): Unique identifier for each supplier
name: Name of the supplier
city: Location of the supplier
2. Inventory Table

Stores details of products listed by suppliers.

Fields:

id (Primary Key): Unique identifier for each inventory item
supplier_id (Foreign Key): References suppliers.id
product_name: Name of the product
quantity: Available stock quantity (≥ 0)
price: Price per unit (> 0)
🔗 Relationship
One supplier can have multiple inventory items
This is a one-to-many relationship
Enforced using a foreign key (supplier_id)

👉 This ensures:

Data consistency
Inventory always belongs to a valid supplier
🔹 Why SQL (Relational Database)

A SQL database (MySQL) was chosen for the following reasons:

1. Structured Data
Data has a fixed schema (suppliers, inventory)
Clearly defined relationships between tables
2. Relationship Handling
SQL supports foreign keys and joins
Essential for linking suppliers with inventory
3. Complex Queries
The assignment requires:
Grouping (GROUP BY)
Aggregation (SUM)
Sorting (ORDER BY)

👉 These operations are efficient and natural in SQL

Why Not NoSQL?
No built-in relationship enforcement
Requires manual validation for references
Aggregation queries are more complex

👉 Since this project involves relational data + aggregation, SQL is a better fit.

🔹 Indexing / Optimization Suggestion

To improve query performance, especially for large datasets:

✅ Index on supplier_id in Inventory Table
CREATE INDEX idx_supplier_id ON inventory(supplier_id);
💡 Benefits:
Faster JOIN operations between suppliers and inventory
Improves performance of grouping queries
Efficient filtering based on supplier
🚀 Additional Optimization (Optional)
Index on price if filtering by price range
Use connection pooling in backend for better performance
✔️ Summary
Designed a relational database with one-to-many relationship
Used SQL for data integrity and complex queries
Applied indexing to optimize performance



🔹 Postman Collection

The Postman collection for testing all APIs is included in this project.

Location:

postman/zeerostock.postman_collection.json
🔹 How to Use
Open Postman
Click on Import

Select the file:

postman/zeerostock.postman_collection.json

Set the base URL (if needed):

http://localhost:2500
Run the APIs
🔹 Available APIs in Collection
Create Supplier
POST /api/supplier
Create Inventory
POST /api/inventory
Get Inventory Summary
GET /api/inventory