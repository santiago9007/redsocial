import { UpcomingEvents } from './UpcomingEvents';
import { FriendRequest } from './FriendRequest';
import { Ads } from './Ads';
import './RightSidebar.css';

export function RightSidebar() {
    return (
        <div className="w3-col m2">
            <UpcomingEvents />
            <br />
            <FriendRequest />
            <br />
            <Ads />
            <br />
            <div className="w3-card w3-round w3-white w3-padding-32 w3-center">
                <p>
                    <i className="fa fa-bug w3-xxlarge"></i>
                </p>
            </div>
        </div>
    );
}
