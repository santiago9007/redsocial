import { useState } from 'react';

export function Accordion() {
    const [openId, setOpenId] = useState(null);

    const toggleAccordion = (id) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <div className="w3-card w3-round">
            <div className="w3-white">
                <button
                    onClick={() => toggleAccordion('Demo1')}
                    className={`w3-button w3-block w3-theme-l1 w3-left-align ${openId === 'Demo1' ? 'w3-theme-d1' : ''}`}
                >
                    <i className="fa fa-circle-o-notch fa-fw w3-margin-right"></i> My Groups
                </button>
                {openId === 'Demo1' && (
                    <div className="w3-show w3-container">
                        <p>Some text..</p>
                    </div>
                )}

                <button
                    onClick={() => toggleAccordion('Demo2')}
                    className={`w3-button w3-block w3-theme-l1 w3-left-align ${openId === 'Demo2' ? 'w3-theme-d1' : ''}`}
                >
                    <i className="fa fa-calendar-check-o fa-fw w3-margin-right"></i> My Events
                </button>
                {openId === 'Demo2' && (
                    <div className="w3-show w3-container">
                        <p>Some other text..</p>
                    </div>
                )}

                <button
                    onClick={() => toggleAccordion('Demo3')}
                    className={`w3-button w3-block w3-theme-l1 w3-left-align ${openId === 'Demo3' ? 'w3-theme-d1' : ''}`}
                >
                    <i className="fa fa-users fa-fw w3-margin-right"></i> My Photos
                </button>
                {openId === 'Demo3' && (
                    <div className="w3-show w3-container">
                        <div className="w3-row-padding">
                            <br />
                            <div className="w3-half">
                                <img
                                    src="https://www.w3schools.com/w3images/lights.jpg"
                                    style={{ width: '100%' }}
                                    className="w3-margin-bottom"
                                    alt="Lights"
                                />
                            </div>
                            <div className="w3-half">
                                <img
                                    src="https://www.w3schools.com/w3images/nature.jpg"
                                    style={{ width: '100%' }}
                                    className="w3-margin-bottom"
                                    alt="Nature"
                                />
                            </div>
                            <div className="w3-half">
                                <img
                                    src="https://www.w3schools.com/w3images/mountains.jpg"
                                    style={{ width: '100%' }}
                                    className="w3-margin-bottom"
                                    alt="Mountains"
                                />
                            </div>
                            <div className="w3-half">
                                <img
                                    src="https://www.w3schools.com/w3images/forest.jpg"
                                    style={{ width: '100%' }}
                                    className="w3-margin-bottom"
                                    alt="Forest"
                                />
                            </div>
                            <div className="w3-half">
                                <img
                                    src="https://www.w3schools.com/w3images/nature.jpg"
                                    style={{ width: '100%' }}
                                    className="w3-margin-bottom"
                                    alt="Nature"
                                />
                            </div>
                            <div className="w3-half">
                                <img
                                    src="https://www.w3schools.com/w3images/snow.jpg"
                                    style={{ width: '100%' }}
                                    className="w3-margin-bottom"
                                    alt="Snow"
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
