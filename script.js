let songs = [];

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const results = document.getElementById("results");

fetch("songs.json")
    .then(response => response.json())
    .then(data => {
        songs = data;
    })
    .catch(error => console.error("Error loading songs:", error));

    function searchSongs() {
        const query = searchInput.value.toLowerCase().trim();

        if (query.length < 3) {
            results.textContent = "3 Buchstaben eingeben.";
            return;
        }

        const searchTerm = searchInput.value.trim().toLowerCase();
        const foundSongs = searchTerm === "das weiße album"
            ? songs.filter(song => song.album.toLowerCase() === "das weiße album")
            : songs.filter(song => {
                const lyrics = song.lyrics.join(" ").toLowerCase();
                return lyrics.includes(searchTerm);
            });
        
        results.innerHTML = "";

        if (foundSongs.length === 0) {
            results.textContent = "Keine Ergebnisse gefunden.";
            return;
        }
         
        foundSongs.forEach(song => {
            const result = document.createElement("div");

            const title = document.createElement("h2");
            title.textContent = song.title;

            const info = document.createElement("p");
            info.textContent = song.artist + " - " + song.album + " - " + song.year;

            result.appendChild(title);
            result.appendChild(info);
            results.appendChild(result);
        });
    }

    searchButton.addEventListener("click", searchSongs);

    if ("serviceWorker" in navigator) {
        window.addEventListener("load", () => {
            navigator.serviceWorker.register("./service-worker.js")
                .then(() => console.log("Service Worker registered successfully."))
                .catch(error => console.error("Service Worker registration failed:", error));
        });
    }

// Hey TBS fan! gib "das weiße album" ein um alle Lieder aus dem Album zu sehen!