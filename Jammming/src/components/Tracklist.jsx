import Track from './Track';

function Tracklist ({tracks, onAdd, onRemove}) {
    return(
        <div>
            {tracks.map(track => {
                return(
                    <Track key={track.id} track={track} onAdd={onAdd} onRemove={onRemove} />
                )

            })};
        </div>
    );
};

export default Tracklist;