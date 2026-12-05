# Government Scheme Finder – Capstone Project

A beginner-friendly Flask + HTML/CSS/JavaScript project. Users can browse schemes, search by keyword, filter by category, and receive indicative matches based on a short profile.

## Features
- Responsive frontend
- Flask backend with JSON API
- Search and category filter
- Eligibility recommendation form (age, annual income, state, gender, occupation, social category)
- Official portal links for further verification

## Run on Windows (PowerShell)
1. Extract the ZIP file.
2. Open PowerShell in the extracted `Government_Scheme_Finder` folder.
3. Create a virtual environment:
   `py -m venv .venv`
4. Activate it:
   `.\.venv\Scripts\Activate.ps1`
5. Install packages:
   `pip install -r requirements.txt`
6. Start the app:
   `python app.py`
7. Open `http://127.0.0.1:5000` in your browser.

If PowerShell blocks activation, run `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` and activate again.

## Project structure
```
Government_Scheme_Finder/
  app.py
  schemes.py
  requirements.txt
  README.md
  templates/index.html
  static/style.css
  static/script.js
```

## Important project note
This capstone uses a small illustrative dataset and simplified matching rules for demonstration. It is NOT an official government eligibility decision service. Scheme rules, income limits, benefits, documents and application windows can change and may differ by state. Always verify details on the official portal linked on each scheme before applying. Do not enter sensitive personal information.
