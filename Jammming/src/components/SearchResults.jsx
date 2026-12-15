import Tracklist from './Tracklist';


function SearchResults ({tracks, onAdd}) {
    return (
        <div className="search-results">
            <h2>Discover Music</h2>
            <Tracklist tracks={tracks} onAdd={onAdd}/>

        </div>
    );
}

export default SearchResults;