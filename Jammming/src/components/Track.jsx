function Track({track, onAdd, onRemove}) {
    return(
        <div className="track">
            <div className="track-info">
                <h3>{track.name}</h3>
                <p>{track.artist}</p>
                <p className="track-album">{track.album}</p>
                </div>

                <div className="track-actions">
                    {onAdd && (
                        <button onClick={() => onAdd(track)}>+</button>
                    )}

                    {onRemove && (
                        <button onClick={() => onRemove(track)}>-</button>
                    )}
            
        </div>
        </div>
        
    );
};

export default Track;