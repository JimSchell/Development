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

    }
};  

export default spotify;