import React from 'react';

const Link = ({route}) => {
    return (
        <ul>
            <li className='md:mr-7 pr-20 md:pr-0 leading-7 md:leading-0'><a href={route.path}>{route.name}</a></li>
        </ul>
    );
};

export default Link;