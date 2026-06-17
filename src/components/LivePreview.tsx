import { useState } from 'react';
import { LiveProvider, LivePreview as ReactLivePreview, LiveError } from 'react-live';

interface LivePreviewProps {
  code: string;
}

type Viewport = 'mobile' | 'tablet' | 'desktop';

const VIEWPORTS: { key: Viewport; label: string; width: string | undefined }[] = [
  { key: 'mobile',  label: '모바일',  width: '375px' },
  { key: 'tablet',  label: '태블릿',  width: '768px' },
  { key: 'desktop', label: '데스크탑', width: undefined },
];

export function LivePreview({ code }: LivePreviewProps) {
  const [viewport, setViewport] = useState<Viewport>('desktop');
  const activeWidth = VIEWPORTS.find((v) => v.key === viewport)?.width;

  return (
    <div className="preview-panel">
      <div className="panel-header">
        <h3>미리보기</h3>
        <div className="viewport-buttons">
          {VIEWPORTS.map(({ key, label }) => (
            <button
              key={key}
              className={`btn-viewport${viewport === key ? ' btn-viewport--active' : ''}`}
              onClick={() => setViewport(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="preview-content">
        <LiveProvider code={code} noInline>
          <div
            className="preview-render"
            style={activeWidth ? { maxWidth: activeWidth, margin: '0 auto' } : undefined}
          >
            <ReactLivePreview />
          </div>
          <LiveError className="preview-error" />
        </LiveProvider>
      </div>
    </div>
  );
}
