import { Profile } from './Profile';
import { Accordion } from './Accordion';
import { Interests } from './Interests';
import { AlertBox } from './AlertBox';
import './Sidebar.css';

export function Sidebar() {
    return (
        <div className="w3-col m3">
            <Profile />
            <br />
            <Accordion />
            <br />
            <Interests />
            <br />
            <AlertBox />
        </div>
    );
}
