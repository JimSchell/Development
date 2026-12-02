import Tracklist from './Tracklist';


function SearchResults ({tracks, onAdd}) {
    return (
        <div>
            <h2>Search Results</h2>
            <Tracklist tracks={tracks} onAdd={onAdd}/>

        </div>
    );
};

export default SearchResults;