import React from 'react';
import ReactDOM from 'react-dom';

const App = () => {
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">Hello from Content Script!</h1>
        </div>
    );
};

const root = document.createElement('div');
root.id = 'my-extension-root';
document.body.appendChild(root);

ReactDOM.render(<App />, root);