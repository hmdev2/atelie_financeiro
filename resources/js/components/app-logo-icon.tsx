import { type SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg {...props} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M20 3C10.6 3 3 10.1 3 19c0 8.7 6.8 16 15.5 17.5 2.4.4 4.2-1.5 3.7-3.5l-.8-3.1c-.5-2 1-3.9 3-3.9h3.2C33 26 37 21.6 37 16.7 37 9 29.4 3 20 3Zm-9 15a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Zm6-7a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Zm9 1a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Zm5 7a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" fillRule="evenodd" />
        </svg>
    );
}
