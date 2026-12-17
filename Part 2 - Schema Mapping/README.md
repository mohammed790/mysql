# Part 2: Relational Schema Mapping — User & Product ERD (2 Grades)

## Files Included
- **`user_product_schema.svg`** — Visual Relational Schema Mapping diagram showing Primary Keys (underlined), Unique Keys, Foreign Keys, and referential integrity arrows.
- **`user_product_schema.html`** — Standalone printable HTML view of the schema diagram.
- **`user_product_schema.drawio`** — Editable diagram file compatible with [diagrams.net / draw.io](https://app.diagrams.net).
- **`schema_mapping.sql`** — Executable MySQL DDL implementing the mapped relational schema.

---

## Mapping Rules Applied

1. **Strong Entity `User`:**
   - Mapped to table **`User`**.
   - `id` → **Primary Key (`PK`)**.
   - `email` → **Unique Candidate Key (`UNIQUE`, `NOT NULL`)** (underlined in the ERD alongside `id`).
   - Simple attributes `password` and `role` → regular columns.
2. **Composite Attribute `userName (firstName, lastName)`:**
   - Decomposed into its atomic components **`firstName`** and **`lastName`** inside the `User` table (`userName` itself is not stored as a column).
3. **Multivalued Attribute `phone` (Double Oval):**
   - Mapped to a separate table **`User_Phone`** containing the foreign key `userId` referencing `User(id)` and the attribute `phone`.
   - Composite Primary Key: **`(userId, phone)`**.
4. **Strong Entity `Product` & `1 : N` Relationship `Own`:**
   - Mapped to table **`Product`** with primary key **`id`** and simple attributes `name`, `price`, `stock`, and `isDeleted`.
   - For the **1 : N** relationship `Own` (`User` **1** — **N** `Product`), the primary key of the `1`-side (`User.id`) is added as a **Foreign Key (`userId`)** on the `N`-side table (`Product`).

---

## Resulting Relational Schema

- **`User`** (**`id`** [PK], `firstName`, `lastName`, `email` [UNIQUE], `password`, `role`)
- **`User_Phone`** (**`userId`** [PK, FK → `User.id`], **`phone`** [PK])
- **`Product`** (**`id`** [PK], `name`, `price`, `stock`, `isDeleted`, `userId` [FK → `User.id`])
