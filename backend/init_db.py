from db.database import create_tables, drop_tables, SessionLocal
from sqlalchemy.orm import Session
from models.users import User



def seed_db():
    db: Session = SessionLocal()
    try:
        print("start init db")
        drop_tables()
        create_tables()
        print("tables_created")
    except Exception as e:
        db.rollback()
        print(f"Error seeding db: {e}")
        raise
    finally:
        db.close()

if __name__ == "__main__":
    seed_db()