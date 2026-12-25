import React from 'react';
import {createRoot} from 'react-dom/client';
import {Guide} from './Guide.jsx';
import './style.css';

const root=createRoot(document.getElementById('root'));
function render(){root.render(<Guide slug={location.hash.slice(2)}/>);}
window.addEventListener('hashchange',render);
render();
