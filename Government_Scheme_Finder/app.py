from flask import Flask, render_template, request, jsonify
from schemes import SCHEMES

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/schemes")
def get_schemes():
    q = request.args.get("q", "").strip().lower()
    category = request.args.get("category", "All")
    schemes = SCHEMES
    if q:
        schemes = [s for s in schemes if q in (s["name"] + " " + s["description"] + " " + s["benefit"]).lower()]
    if category != "All":
        schemes = [s for s in schemes if s["category"] == category]
    return jsonify(schemes)

@app.route("/api/recommend", methods=["POST"])
def recommend():
    data = request.get_json() or {}
    try:
        age = int(data.get("age", 0))
        income = float(data.get("income", 0))
    except (TypeError, ValueError):
        return jsonify({"error": "Please enter a valid age and annual income."}), 400
    state = str(data.get("state", "")).strip().lower()
    gender = str(data.get("gender", "Any")).strip()
    occupation = str(data.get("occupation", "Any")).strip()
    category = str(data.get("social_category", "Any")).strip()
    results = []
    for scheme in SCHEMES:
        rules = scheme["eligibility"]
        if age < rules["min_age"] or age > rules["max_age"]:
            continue
        if income > rules["max_income"]:
            continue
        if rules["states"] and state not in [x.lower() for x in rules["states"]]:
            continue
        if rules["gender"] != "Any" and gender != rules["gender"]:
            continue
        if rules["occupations"] and occupation not in rules["occupations"]:
            continue
        if rules["social_categories"] and category not in rules["social_categories"]:
            continue
        results.append(scheme)
    return jsonify({"count": len(results), "schemes": results,
                    "note": "These are indicative matches based on demo rules. Verify current eligibility and application details on the official portal."})

if __name__ == "__main__":
    app.run(debug=True)
