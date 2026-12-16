const CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID;

const REDIRECT_URI = window.location.origin + "/";
console.log(REDIRECT_URI);

const AUTHORIZE_URL = "https://accounts.spotify.com/authorize";

const TOKEN_URL = "https://accounts.spotify.com/api/token";

const SCOPES = "user-read-private playlist-modify-private";

export async function authorize() {
    const codeVerifier = generateRandomString(64);
    const hashed = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(codeVerifier)
    );

const codeChallenge = btoa(
    String.fromCharCode(...new Uint8Array(hashed))
)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");


sessionStorage.setItem("spotify_code_verifier", codeVerifier);

const params = new URLSearchParams({
    response_type: "code",
    client_id: CLIENT_ID,
    scope: SCOPES,
    redirect_uri: REDIRECT_URI,
    code_challenge_method: "S256",
    code_challenge: codeChallenge
});
const url = `${AUTHORIZE_URL}?${params.toString()}`;
window.location.href = url;

}

export async function getAccessToken(){
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    const codeVerifier = sessionStorage.getItem("spotify_code_verifier");
    if (!code) {
        return;
    }
if (!codeVerifier) {
    throw new Error("Spotify code verifier is missing");
}

const url = TOKEN_URL;
const response = await fetch(url, {


method: "POST",
headers: {
    "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({
    client_id: CLIENT_ID,
    grant_type: "authorization_code",
    code: code,
    redirect_uri: REDIRECT_URI,
    code_verifier: codeVerifier
    })
});

const data = await response.json();
if (!response.ok) {
    throw new Error(data.error_description || "Spotify authentication failed");
}
window.history.replaceState({}, document.title,"/");
sessionStorage.removeItem("spotify_code_verifier");
return data.access_token;

}


function generateRandomString(length) {
  const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const values = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(values, x => possible[x % possible.length]).join('');
}