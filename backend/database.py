import psycopg2, os
from dotenv import load_dotenv

load_dotenv()

def get_connection():
    return psycopg2.connect(
        host=os.getenv('DB_HOST'),
        port=os.getenv('DB_PORT'),
        dbname=os.getenv('DB_NAME'),
        user=os.getenv('DB_USER'),
        password=os.getenv('DB_PASSWORD'),
        sslmode=os.getenv('DB_SSLMODE'),
    )
def init_db():
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("""
    

        CREATE TABLE IF NOT EXISTS products (
            product_id     SERIAL PRIMARY KEY,
            name           VARCHAR(200) NOT NULL,
            description    TEXT,
            price          NUMERIC(10, 2) NOT NULL,
            stock_quantity INTEGER DEFAULT 0,
            created_at     TIMESTAMP DEFAULT NOW()
        );
    
    
    """)
    conn.commit()
    cur.close()
    conn.close()
    print("Database is ready!")