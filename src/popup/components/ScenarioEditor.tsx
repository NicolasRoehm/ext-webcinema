import React, { useState } from 'react';

export type Shot = {
  id: string;
  name: string;
  type: 'scroll' | 'zoom' | 'pause' | 'angle';
  params: Record<string, any>;
};

interface ShotEditorProps {
  shot: Shot;
  onChange: (shot: Shot) => void;
  onDelete: () => void;
}

export const ShotEditor: React.FC<ShotEditorProps> = ({ shot, onChange, onDelete }) => {
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...shot, name: e.target.value });
  };
  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...shot, type: e.target.value as Shot['type'] });
  };
  return (
    <div className="flex flex-col gap-2 border rounded p-2 bg-white shadow">
      <input
        className="border px-2 py-1 rounded"
        value={shot.name}
        onChange={handleNameChange}
        placeholder="Shot name"
      />
      <select className="border px-2 py-1 rounded" value={shot.type} onChange={handleTypeChange}>
        <option value="scroll">Scroll</option>
        <option value="zoom">Zoom</option>
        <option value="pause">Pause</option>
        <option value="angle">Angle</option>
      </select>
      {/* Additional params UI can go here */}
      <button className="text-red-500 text-xs self-end" onClick={onDelete}>Delete</button>
    </div>
  );
};

interface ScenarioEditorProps {
  shots: Shot[];
  setShots: (shots: Shot[]) => void;
}

export const ScenarioEditor: React.FC<ScenarioEditorProps> = ({ shots, setShots }) => {
  // Playback state
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentShotIdx, setCurrentShotIdx] = useState<number | null>(null);

  const addShot = () => {
    setShots([
      ...shots,
      {
        id: Math.random().toString(36).slice(2),
        name: '',
        type: 'scroll',
        params: {},
      },
    ]);
  };
  const updateShot = (idx: number, shot: Shot) => {
    setShots(shots.map((s, i) => (i === idx ? shot : s)));
  };
  const deleteShot = (idx: number) => {
    setShots(shots.filter((_, i) => i !== idx));
  };
  const moveShot = (from: number, to: number) => {
    if (to < 0 || to >= shots.length) return;
    const updated = [...shots];
    const [moved] = updated.splice(from, 1);
    updated.splice(to, 0, moved);
    setShots(updated);
  };
  // Real-time preview handler
  const handlePreview = async () => {
    // Send the scenario to the content script for preview
    if (shots.length === 0) return;
    try {
      // Get the active tab
      const [tab] = await (window as any).chrome.tabs.query({ active: true, currentWindow: true });
      if (tab?.id) {
        (window as any).chrome.tabs.sendMessage(tab.id, {
          type: 'WEB_CINEMA_PREVIEW_SCENARIO',
          scenario: shots,
        });
      }
    } catch (e) {
      alert('Preview failed: ' + (e as Error).message);
    }
  };

  // Playback controls
  const sendPlaybackMessage = async (action: 'play' | 'pause' | 'rewind' | 'fast-forward') => {
    if (shots.length === 0) return;
    try {
      const [tab] = await (window as any).chrome.tabs.query({ active: true, currentWindow: true });
      if (tab?.id) {
        (window as any).chrome.tabs.sendMessage(tab.id, {
          type: 'WEB_CINEMA_PLAYBACK_CONTROL',
          action,
          scenario: shots,
        });
      }
    } catch (e) {
      alert('Playback failed: ' + (e as Error).message);
    }
  };

  const handlePlay = () => {
    setIsPlaying(true);
    setCurrentShotIdx(0);
    sendPlaybackMessage('play');
  };
  const handlePause = () => {
    setIsPlaying(false);
    sendPlaybackMessage('pause');
  };
  const handleRewind = () => {
    setCurrentShotIdx(0);
    sendPlaybackMessage('rewind');
  };
  const handleFastForward = () => {
    setCurrentShotIdx(shots.length - 1);
    sendPlaybackMessage('fast-forward');
  };
  // Save scenario to localStorage
  const handleSave = () => {
    try {
      localStorage.setItem('webcinema_scenario', JSON.stringify(shots));
      alert('Scenario saved!');
    } catch (e) {
      alert('Save failed: ' + (e as Error).message);
    }
  };

  // Load scenario from localStorage
  const handleLoad = () => {
    try {
      const data = localStorage.getItem('webcinema_scenario');
      if (data) {
        setShots(JSON.parse(data));
        alert('Scenario loaded!');
      } else {
        alert('No saved scenario found.');
      }
    } catch (e) {
      alert('Load failed: ' + (e as Error).message);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Playback Controls */}
      <div className="flex gap-2 items-center mb-2">
        <button
          className="bg-gray-300 px-2 py-1 rounded disabled:opacity-50"
          onClick={handleRewind}
          disabled={shots.length === 0 || currentShotIdx === 0}
          title="Rewind"
        >⏪</button>
        {isPlaying ? (
          <button
            className="bg-blue-500 text-white px-3 py-1 rounded"
            onClick={handlePause}
            disabled={shots.length === 0}
            title="Pause"
          >Pause</button>
        ) : (
          <button
            className="bg-blue-500 text-white px-3 py-1 rounded"
            onClick={handlePlay}
            disabled={shots.length === 0}
            title="Play"
          >Play</button>
        )}
        <button
          className="bg-gray-300 px-2 py-1 rounded disabled:opacity-50"
          onClick={handleFastForward}
          disabled={shots.length === 0 || currentShotIdx === shots.length - 1}
          title="Fast Forward"
        >⏩</button>
        {currentShotIdx !== null && shots.length > 0 && (
          <span className="ml-2 text-xs text-gray-600">Shot {currentShotIdx + 1} / {shots.length}</span>
        )}
      </div>
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-lg">Scenario Shots</h2>
        <div className="flex gap-2">
          <button className="bg-blue-500 text-white px-3 py-1 rounded" onClick={addShot}>Add Shot</button>
          <button className="bg-gray-500 text-white px-3 py-1 rounded" onClick={handleSave} disabled={shots.length === 0} title="Save scenario to local storage">Save</button>
          <button className="bg-yellow-500 text-white px-3 py-1 rounded" onClick={handleLoad} title="Load scenario from local storage">Load</button>
          <button
            className="bg-green-500 text-white px-3 py-1 rounded"
            onClick={handlePreview}
            disabled={shots.length === 0}
            title="Preview scenario in real time"
          >Preview</button>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {shots.map((shot, idx) => (
          <div key={shot.id} className="flex items-center gap-2">
            <button
              className="text-gray-400 hover:text-black"
              onClick={() => moveShot(idx, idx - 1)}
              disabled={idx === 0}
              title="Move up"
            >↑</button>
            <button
              className="text-gray-400 hover:text-black"
              onClick={() => moveShot(idx, idx + 1)}
              disabled={idx === shots.length - 1}
              title="Move down"
            >↓</button>
            <ShotEditor
              shot={shot}
              onChange={s => updateShot(idx, s)}
              onDelete={() => deleteShot(idx)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
