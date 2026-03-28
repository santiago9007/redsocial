export function Post({ avatar, author, timestamp, content, images, hasExtraText }) {
    return (
        <div className="w3-container w3-card w3-white w3-round w3-margin">
            <br />
            <img
                src={avatar}
                alt="Avatar"
                className="w3-left w3-circle w3-margin-right"
                style={{ width: '60px' }}
            />
            <span className="w3-right w3-opacity">{timestamp}</span>
            <h4>{author}</h4>
            <br />
            <hr className="w3-clear" />
            <p>{content}</p>
            {images.length > 0 && (
                <div className="w3-row-padding" style={{ margin: '0 -16px' }}>
                    {images.map((image, index) => (
                        <div key={index} className={images.length > 1 ? 'w3-half' : 'w3-full'}>
                            <img
                                src={image}
                                style={{ width: '100%' }}
                                alt={`Post content ${index + 1}`}
                                className="w3-margin-bottom"
                            />
                        </div>
                    ))}
                </div>
            )}
            {hasExtraText && (
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
            )}
            <button type="button" className="w3-button w3-theme-d1 w3-margin-bottom">
                <i className="fa fa-thumbs-up"></i> Like
            </button>
            <button type="button" className="w3-button w3-theme-d2 w3-margin-bottom">
                <i className="fa fa-comment"></i> Comment
            </button>
        </div>
    );
}
