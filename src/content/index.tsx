
import React from 'react';
import ReactDOM from 'react-dom/client';
import { smoothVerticalScroll, zoomInOnElement, zoomOutFromElement } from '../utils';



const pickerOverlayStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    zIndex: 2147483646,
    pointerEvents: 'none',
};

const highlightStyle: Partial<CSSStyleDeclaration> = {
    outline: '2px solid #3b82f6',
    outlineOffset: '2px',
    background: 'rgba(59,130,246,0.08)',
    cursor: 'pointer',
};

const App = () => {
    const [pickerActive, setPickerActive] = React.useState(false);
    const [hoveredEl, setHoveredEl] = React.useState<HTMLElement | null>(null);
    const [lastStyle, setLastStyle] = React.useState<Partial<CSSStyleDeclaration> | null>(null);

    React.useEffect(() => {
        if (!pickerActive) {
            if (hoveredEl && lastStyle) {
                Object.assign(hoveredEl.style, lastStyle);
            }
            setHoveredEl(null);
            setLastStyle(null);
            return;
        }

        function onMouseMove(e: MouseEvent) {
            if (!(e.target instanceof HTMLElement)) return;
            if (hoveredEl && hoveredEl !== e.target && lastStyle) {
                Object.assign(hoveredEl.style, lastStyle);
            }
            if (e.target.id === 'webcinema-content-root' || e.target.closest('#webcinema-content-root')) return;
            setHoveredEl(e.target);
            setLastStyle({
                outline: e.target.style.outline,
                outlineOffset: e.target.style.outlineOffset,
                background: e.target.style.background,
                cursor: e.target.style.cursor,
            });
            Object.assign(e.target.style, highlightStyle);
        }

        function onClick(e: MouseEvent) {
            if (!(e.target instanceof HTMLElement)) return;
            if (e.target.id === 'webcinema-content-root' || e.target.closest('#webcinema-content-root')) return;
            e.preventDefault();
            e.stopPropagation();
            setPickerActive(false);
            if (hoveredEl && lastStyle) {
                Object.assign(hoveredEl.style, lastStyle);
            }
            // Focus on the selected element
            zoomInOnElement(getElementSelector(e.target), 2, 800);
        }

        function onKeyDown(e: KeyboardEvent) {
            if (e.key === 'Escape') setPickerActive(false);
        }

        document.addEventListener('mousemove', onMouseMove, true);
        document.addEventListener('click', onClick, true);
        document.addEventListener('keydown', onKeyDown, true);
        return () => {
            document.removeEventListener('mousemove', onMouseMove, true);
            document.removeEventListener('click', onClick, true);
            document.removeEventListener('keydown', onKeyDown, true);
        };
        // eslint-disable-next-line
    }, [pickerActive, hoveredEl, lastStyle]);

    function getElementSelector(el: HTMLElement): string {
        if (el.id) return `#${el.id}`;
        if (el.className && typeof el.className === 'string') {
            const classSelector = el.className.trim().split(/\s+/).map((c) => `.${c}`).join('');
            return el.tagName.toLowerCase() + classSelector;
        }
        return el.tagName.toLowerCase();
    }

    return (
        <div className="p-4 bg-white rounded shadow-lg fixed top-4 right-4 z-50" id="webcinema-content-root">
            <h1 className="text-2xl font-bold mb-2">WebCinema: Content Script</h1>
            <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                onClick={() => smoothVerticalScroll('down', 2000)}
            >
                Scroll Down Cinematically
            </button>
            <button
                className="bg-gray-600 text-white px-4 py-2 rounded ml-2 hover:bg-gray-700 transition"
                onClick={() => smoothVerticalScroll('up', 2000)}
            >
                Scroll Up Cinematically
            </button>

            <div className="mt-4">
                <input
                    id="zoom-selector"
                    className="border px-2 py-1 rounded mr-2"
                    placeholder="CSS selector (e.g. #main, .section)"
                    defaultValue="body"
                />
                <button
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition mr-2"
                    onClick={() => {
                        const selector = (document.getElementById('zoom-selector') as HTMLInputElement)?.value || 'body';
                        zoomInOnElement(selector, 2, 800);
                    }}
                >
                    Zoom In
                </button>
                <button
                    className="bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700 transition"
                    onClick={() => {
                        const selector = (document.getElementById('zoom-selector') as HTMLInputElement)?.value || 'body';
                        zoomOutFromElement(selector, 800);
                    }}
                >
                    Zoom Out
                </button>
            </div>

            <div className="mt-4">
                <button
                    className={`bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition ${pickerActive ? 'opacity-50 cursor-not-allowed' : ''}`}
                    onClick={() => setPickerActive(true)}
                    disabled={pickerActive}
                >
                    {pickerActive ? 'Select an element...' : 'Select Element to Focus'}
                </button>
                {pickerActive && (
                    <div style={pickerOverlayStyle} />
                )}
            </div>
        </div>
    );
};

const root = document.createElement('div');
root.id = 'webcinema-content-root';
document.body.appendChild(root);


ReactDOM.createRoot(root).render(<App />);

// Listen for scenario preview messages from the popup
type Shot = {
    id: string;
    name: string;
    type: 'scroll' | 'zoom' | 'pause' | 'angle';
    params: Record<string, any>;
};

async function executeScenario(shots: Shot[]) {
    for (const shot of shots) {
        switch (shot.type) {
            case 'scroll': {
                const direction = shot.params?.direction || 'down';
                const duration = shot.params?.duration || 2000;
                smoothVerticalScroll(direction, duration);
                await new Promise(res => setTimeout(res, duration + 100));
                break;
            }
            case 'zoom': {
                const selector = shot.params?.selector || 'body';
                const scale = shot.params?.scale || 2;
                const duration = shot.params?.duration || 800;
                zoomInOnElement(selector, scale, duration);
                await new Promise(res => setTimeout(res, duration + 100));
                break;
            }
            case 'pause': {
                const duration = shot.params?.duration || 1000;
                await new Promise(res => setTimeout(res, duration));
                break;
            }
            case 'angle': {
                // Placeholder: implement 3D camera angle effect if needed
                // For now, just pause for effect
                const duration = shot.params?.duration || 1000;
                await new Promise(res => setTimeout(res, duration));
                break;
            }
            default:
                break;
        }
    }
}

if ((window as any).chrome?.runtime?.onMessage) {
    (window as any).chrome.runtime.onMessage.addListener((msg: any, _sender: any, sendResponse: any) => {
        if (msg?.type === 'WEB_CINEMA_PREVIEW_SCENARIO' && Array.isArray(msg.scenario)) {
            executeScenario(msg.scenario);
            sendResponse({ ok: true });
        }
    });
}