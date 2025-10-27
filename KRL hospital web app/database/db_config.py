import psycopg2

def get_connection():
    try:
        connection = psycopg2.connect(
            host="localhost",
            database="krl_hospital",
            user="postgres",
            password="your_password_here"
        )
        return connection
    except Exception as e:
        print("Error connecting to database:", e)
        return None
