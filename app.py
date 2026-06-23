import json
from pathlib import Path

from flask import Flask, jsonify, render_template, request, send_from_directory

app = Flask(__name__)
app.config["DATA_FILE"] = Path(__file__).with_name("data.json")


def load_data():
    if not app.config["DATA_FILE"].exists():
        return {"donations": [], "requests": [], "bhandara": []}
    with app.config["DATA_FILE"].open("r", encoding="utf-8") as handle:
        return json.load(handle)


def save_data(data):
    with app.config["DATA_FILE"].open("w", encoding="utf-8") as handle:
        json.dump(data, handle, indent=2)


@app.route("/")
def home():
    return send_from_directory(app.root_path, "index.html")


@app.route("/<path:filename>")
def static_files(filename):
    if filename.endswith((".html", ".css", ".js", ".png", ".jpg", ".jpeg", ".svg", ".gif", ".ico")):
        return send_from_directory(app.root_path, filename)
    return "Not Found", 404


@app.route("/api/donate", methods=["POST"])
def donate():
    data = load_data()
    entry = {
        "food_type": request.form.get("food_type", ""),
        "quantity": request.form.get("quantity", ""),
        "location": request.form.get("location", ""),
        "expiry": request.form.get("expiry", ""),
    }
    data["donations"].append(entry)
    save_data(data)
    return jsonify({"success": True, "message": "Donation saved", "entry": entry})


@app.route("/api/request", methods=["POST"])
def request_help():
    data = load_data()
    entry = {
        "name": request.form.get("name", ""),
        "food_needed": request.form.get("food_needed", ""),
        "quantity": request.form.get("quantity", ""),
        "location": request.form.get("location", ""),
        "receiver_type": request.form.get("receiver_type", ""),
    }
    data["requests"].append(entry)
    save_data(data)
    return jsonify({"success": True, "message": "Request saved", "entry": entry})


@app.route("/api/bhandara", methods=["POST"])
def bhandara():
    data = load_data()
    entry = {
        "name": request.form.get("name", ""),
        "people": request.form.get("people", ""),
        "amount": request.form.get("amount", ""),
        "location": request.form.get("location", ""),
    }
    data["bhandara"].append(entry)
    save_data(data)
    return jsonify({"success": True, "message": "Bhandara saved", "entry": entry})


@app.route("/api/volunteer", methods=["POST"])
def volunteer():
    data = load_data()
    entry = {
        "name": request.form.get("name", ""),
        "pickup_location": request.form.get("pickup_location", ""),
        "date": request.form.get("date", ""),
        "time_slot": request.form.get("time_slot", ""),
        "contact_number": request.form.get("contact_number", ""),
    }
    data.setdefault("volunteers", []).append(entry)
    save_data(data)
    return jsonify({"success": True, "message": "Volunteer saved", "entry": entry})


if __name__ == "__main__":
    app.run(debug=True)