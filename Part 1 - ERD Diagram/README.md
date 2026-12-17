# Part 1: ERD Diagram — Musicana Records (3 Grades)

## Files Included
- **`musicana_erd.svg`** — High-resolution vector ERD diagram in Chen notation (opens directly in any browser or image viewer).
- **`musicana_erd.html`** — Printable standalone HTML wrapper for the SVG diagram.
- **`musicana_erd.drawio`** — Editable diagram file compatible with [diagrams.net / draw.io](https://app.diagrams.net).

---

## 1. Entities & Attributes

| Entity | Attributes | Key / Constraint Notes |
| :--- | :--- | :--- |
| **Musician** | **`Musician_ID`** (PK), `Name`, `Address` (`Street`, `City`), `Phone` | `Address` is a **composite attribute** composed of `Street` and `City`. |
| **Instrument** | **`Name`** (PK), `Musical_Key` | Each instrument has a **unique name** (Primary Key) and a musical key (e.g., `C`, `B-flat`, `E-flat`). |
| **Album** | **`Album_ID`** (PK), `Title` (UNIQUE), `Copyright_Date` | `Album_ID` is the Primary Key; `Title` is a **unique** candidate key. |
| **Song** | **`Title`** (PK), `Author` | Each song has a **unique title** (Primary Key) and an author. |

---

## 2. Relationships, Cardinalities & Participation Constraints

| Relationship | Connected Entities | Cardinality | Participation | Business Rule |
| :--- | :--- | :---: | :--- | :--- |
| **Plays** | `Musician` ↔ `Instrument` | **M : N** | Musician: Partial<br>Instrument: Partial | A musician may play several instruments, and an instrument may be played by several musicians. |
| **Contains** | `Album` ↔ `Song` | **1 : N** | Album: **Total** (double line)<br>Song: Partial | Each album has a number of songs on it, and no song may appear on more than one album. |
| **Performs** | `Musician` ↔ `Song` | **M : N** | Musician: Partial<br>Song: **Total** (double line) | Each song is performed by one or more musicians, and a musician may perform a number of songs. |
| **Produces** | `Musician` ↔ `Album` | **1 : N** | Musician: Partial<br>Album: **Total** (double line) | Each album has exactly one musician who acts as its producer; a producer may produce several albums. |

---

## 3. Mermaid Reference Diagram

```mermaid
erDiagram
    MUSICIAN {
        int Musician_ID PK
        string Name
        string Street "Composite: Address"
        string City "Composite: Address"
        string Phone
    }

    INSTRUMENT {
        string Name PK
        string Musical_Key
    }

    ALBUM {
        int Album_ID PK
        string Title UK
        date Copyright_Date
    }

    SONG {
        string Title PK
        string Author
    }

    MUSICIAN }o--o{ INSTRUMENT : Plays
    MUSICIAN ||--o{ ALBUM : Produces
    ALBUM ||--o{ SONG : Contains
    MUSICIAN }o--|{ SONG : Performs
```
