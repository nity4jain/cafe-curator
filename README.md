```markdown
# ☕ Cafe Curator

A simple web app that helps you **find nearby cafes** using the **Google Maps Places API**.  
It uses **geolocation with 10-minute caching** for faster loads and fewer permission prompts.  

---

## 🚀 Features
- Detects your location (with caching to speed up reloads).
- Fetches nearby cafes using the Google Places API.
- Works both on **desktop** and **mobile**.
- Hosted on **GitHub Pages** for easy access.

---

## 🛠️ Tech Stack
- **HTML5**  
- **CSS3**  
- **JavaScript (ES6)**  
- **Google Maps Places API**

---

## 📂 Project Structure
```

cafe-curator/
│── index.html     # Main HTML file
│── style.css      # Styles
│── script.js      # Logic (geolocation + API fetch)
│── README.md      # Project documentation

````

---

## ⚙️ Setup & Installation

1. Clone the repo:
   ```bash
   git clone https://github.com/nity4jain/cafe-curator.git
   cd cafe-curator
````

2. Open `index.html` in a browser (for local testing).

3. To run with API access, you’ll need a **Google Maps API key**:

   * Go to [Google Cloud Console](https://console.cloud.google.com/).
   * Enable the **Places API** and **Maps JavaScript API**.
   * Create an **API key**.
   * Replace the placeholder `YOUR_API_KEY` in `index.html` with your own key.

---

## 🌐 Hosting on GitHub Pages

This project is hosted at:
👉 [Cafe Curator on GitHub Pages](https://nity4jain.github.io/cafe-curator/)

To host your own:

1. Push your code to GitHub.
2. Go to **Repository → Settings → Pages**.
3. Set the branch to `main` (or `master`) and root folder `/`.
4. Your site will be live at:

   ```
   https://<your-username>.github.io/<repo-name>/
   ```

---

## 🔑 API Key Restrictions

For security, restrict your key:

1. In Google Cloud Console → Credentials, edit your API key.
2. Under **Application restrictions**, choose **HTTP referrers (websites)**.
3. Add:

   ```
   https://<your-username>.github.io/*
   https://*.github.io/*
   ```
4. Save changes (may take a few minutes to apply).

---

## 🙌 Credits

Built with ❤️ using:

* [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript/overview)
* [Google Places API](https://developers.google.com/maps/documentation/places/web-service/overview)

---
