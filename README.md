# 📊 LeetMetric

> Track, visualize, and analyze your LeetCode progress — all in one place.

---
> ⚠️ **Note:** This project uses a proxy server to fetch LeetCode data. The proxy may expire or go offline over time. If stats don't load, the proxy endpoint might be down.

---

## ✨ Features

- 🔍 Search any LeetCode user by username
- 📈 View total solved problems (Easy / Medium / Hard breakdown)
- 🏆 Display ranking, acceptance rate, and submission stats
- 📊 Visual progress indicators
- ⚡ Fast, lightweight — no frameworks, pure Vanilla JS

---

## 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| HTML5 | Structure & markup |
| CSS3 | Styling & layout |
| JavaScript (Vanilla) | Logic, API calls, DOM manipulation |
| Proxy Server | Bypasses LeetCode CORS restrictions |

---

## 📁 Project Structure

```
LEETMETRIC/
├── index.html       # Main HTML file
└── script.js        # All JS logic — API fetch, DOM updates
```

---

## ⚙️ How It Works

1. User enters a LeetCode username
2. A request is sent to a **proxy server** (to avoid CORS issues with LeetCode's API)
3. The proxy fetches data from LeetCode and returns it
4. Stats are parsed and displayed on the page

### 🔁 Proxy Note

LeetCode doesn't allow direct browser requests due to CORS policy. This project uses a public/custom proxy to work around that.

```
Browser → Proxy Server → LeetCode API → Proxy Server → Browser
```

> If you're self-hosting, replace the proxy URL in `script.js` with your own proxy endpoint.

---

## 🧑‍💻 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/PRATHMESHSURWASE/leetmetric.git
cd leetmetric
```

### 2. Open in browser

Just open `index.html` directly in your browser — no build step needed.

```bash
# Or use VS Code Live Server extension
```

---

## ⚠️ Known Limitations

- The proxy server used may **expire or go offline** — stats won't load if the proxy is down
- LeetCode may change their API response format, which could break parsing
- No backend or database — purely client-side

---

## 🤝 Contributing

Pull requests are welcome! If the proxy is down, feel free to open an issue or submit a fix with an updated endpoint.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

**Prathmesh Surwase**
- GitHub: [@PRATHMESHSURWASE](https://github.com/PRATHMESHSURWASE)
- LinkedIn: [Prathmesh Surwase](https://linkedin.com/in/prathmesh-surwase)

---

> ⭐ If you found this useful, consider starring the repo!
