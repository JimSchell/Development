let accessToken;


const spotify = {
    setAccessToken (token){
        if(!token) return;
        accessToken = token;
        sessionStorage.setItem("spotify_access_token", token);
    },

    getAccessToken () {
        return accessToken || sessionStorage.getItem("spotify_access_token");
    },

      

    search(term) {
        const accessToken = spotify.getAccessToken();
        const url = `https://api.spotify.com/v1/search?type=track&q=${encodeURIComponent(term)}`;
        return fetch(url, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        })
    .then(response => response.json())
    .then(response => {
        return response.tracks.items.map(track => ({
            id:track.id,
            name:track.name,
            artist: track.artists[0].name,
            album: track.album.name,
            uri: track.uri
        }));
    })
    },
    
    getUserId() {
        const accessToken = spotify.getAccessToken();
        const url = "https://api.spotify.com/v1/me";
        return fetch (url, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        })

        .then(response => response.json())
        .then(jsonResponse => {
            return jsonResponse.id;
        });

    },

    savePlaylist(name, trackUris) {
        const accessToken = spotify.getAccessToken();
        return spotify.getUserId()
        .then(userId => {
        const url = `https://api.spotify.com/v1/me/playlists`;
            return fetch(url, {
                method:"POST",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "content-type": "application/json"
                },
                
                body: JSON.stringify({
                name: name,
                description: "Created with Jammming",
                public: false
            })
            })

        .then(response => response.json())
        .then(jsonResponse => {
            const playlistId = jsonResponse.id;
            const trackUrl = `https://api.spotify.com/v1/playlists/${playlistId}/items`;
            return fetch(trackUrl, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-type": "application/json"
                },
                body: JSON.stringify({
                    uris: trackUris
                })
            })
            .then(response => response.json())
            
            
        });

        
        });

    }

};

    
    


export default spotify;