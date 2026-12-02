

function Track({track, onAdd, onRemove}) {
    return(
        <div>
            <h1>{track.artist}</h1>
            <h2>{track.name}</h2>
            <h2>{track.album}</h2>
            {onAdd && <button onClick={() => onAdd(track)}>+</button>}
            {onRemove && <button onClick={() => onRemove(track)}>-</button>}

        </div>
    );
};

export default Track;