let accessToken;
let expiresIn;
let tokenExpiration;

const spotify = {
    getAccessToken() {

        if (accessToken && Date.now() < tokenExpiration) {
            return accessToken;
        }

        const hash = window.location.hash
        .substring(1)
        .split("&");
        
        const tokenMatch = hash.find(item => item.startsWith("access_token="));
        if (tokenMatch) {
            accessToken = tokenMatch.split("=")[1];
        }

        const expiresInMatch= hash.find(item => item.startsWith("expires_in="));
        if (expiresInMatch) {
            expiresIn = expiresInMatch.split("=")[1];
        }

        tokenExpiration = Date.now() + (expiresIn * 1000);

        window.history.replaceState(null, null, window.location.pathname);

        return accessToken;

    },

    search(term) {
        const accessToken = spotify.getAccessToken();
        const url = `https://api.spotify.com/v1/search?type=track&q=${term}`;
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
    
    
    }
};  

export default spotify;