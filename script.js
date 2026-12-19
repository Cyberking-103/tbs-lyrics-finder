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

       const foundSongs = songs.filter(song => {
        const album = song.album.toLowerCase();

        if (searchTerm === "das weiße album") {
            return album === "das weiße album";
        }

        if (searchTerm === "das schwarze album") {
            return album === "das schwarze album";
        }
        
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
            result.classList.add("song-card");

            const title = document.createElement("h2");
            title.textContent = song.title;

            const info = document.createElement("p");
            info.textContent = song.artist + " - " + song.year;

            const album = document.createElement("span");
            album.textContent = song.album;
            album.classList.add("album-box");

            result.appendChild(title);
            result.appendChild(info);
            result.appendChild(album);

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