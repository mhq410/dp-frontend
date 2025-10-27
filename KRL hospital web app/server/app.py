from flask import Flask, request, jsonify
from database.db_config import get_connection

app = Flask(__name__)

@app.route('/signup', methods=['POST'])
def signup():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    role = data.get('role')  # doctor or patient
    password = data.get('password')

    conn = get_connection()
    if not conn:
        return jsonify({"error": "Database connection failed"}), 500

    cur = conn.cursor()
    cur.execute("""
        INSERT INTO users (name, email, role, password)
        VALUES (%s, %s, %s, %s)
    """, (name, email, role, password))

    conn.commit()
    cur.close()
    conn.close()
    return jsonify({"message": "Signup successful!"})

@app.route('/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    conn = get_connection()
    cur = conn.cursor()
    cur.execute("SELECT * FROM users WHERE email=%s AND password=%s", (email, password))
    user = cur.fetchone()

    cur.close()
    conn.close()

    if user:
        return jsonify({"message": "Login successful!"})
    else:
        return jsonify({"error": "Invalid credentials"}), 401

if __name__ == "__main__":
    app.run(debug=True)
    
