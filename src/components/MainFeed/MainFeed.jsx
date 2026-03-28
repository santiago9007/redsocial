import { PostCreator } from './PostCreator';
import { Post } from './Post';
import './MainFeed.css';

export function MainFeed() {
    const posts = [
        {
            id: 1,
            avatar: 'https://www.w3schools.com/w3images/avatar2.png',
            author: 'John Doe',
            timestamp: '1 min',
            content: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
            images: [
                'https://www.w3schools.com/w3images/lights.jpg',
                'https://www.w3schools.com/w3images/nature.jpg'
            ]
        },
        {
            id: 2,
            avatar: 'https://www.w3schools.com/w3images/avatar5.png',
            author: 'Jane Doe',
            timestamp: '16 min',
            content: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
            images: []
        },
        {
            id: 3,
            avatar: 'https://www.w3schools.com/w3images/avatar6.png',
            author: 'Angie Jane',
            timestamp: '32 min',
            content: 'Have you seen this?',
            images: ['https://www.w3schools.com/w3images/nature.jpg'],
            hasExtraText: true
        }
    ];

    return (
        <div className="w3-col m7">
            <PostCreator />
            {posts.map(post => (
                <Post
                    key={post.id}
                    avatar={post.avatar}
                    author={post.author}
                    timestamp={post.timestamp}
                    content={post.content}
                    images={post.images}
                    hasExtraText={post.hasExtraText}
                />
            ))}
        </div>
    );
}
