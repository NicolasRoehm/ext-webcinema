import React, { useState, useEffect } from 'react';
import { ScenarioEditor, Shot } from './ScenarioEditor';

const App: React.FC = () => {
    const [shots, setShots] = useState<Shot[]>([]);

    // Load scenario from localStorage on mount
    useEffect(() => {
        const data = localStorage.getItem('webcinema_scenario');
        if (data) {
            try {
                setShots(JSON.parse(data));
            } catch {
                // ignore parse errors
            }
        }
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">WebCinema Scenario Creator</h1>
            <div className="w-full max-w-xl">
                <ScenarioEditor shots={shots} setShots={setShots} />
            </div>
        </div>
    );
};

export default App;