import React from 'react';

interface WindowPoint {
  left: string;
  top: string;
  tone: 'gold' | 'pink' | 'peach';
  delay: string;
  duration: string;
}

const CITY_WINDOWS: WindowPoint[] = [
  { left: '21.8%', top: '44%', tone: 'gold', delay: '0s', duration: '4.2s' },
  { left: '22.4%', top: '49%', tone: 'pink', delay: '1.1s', duration: '5.1s' },
  { left: '29.2%', top: '47%', tone: 'gold', delay: '0.5s', duration: '4.6s' },
  { left: '31.5%', top: '53%', tone: 'peach', delay: '2.0s', duration: '5.6s' },
  { left: '35.8%', top: '43%', tone: 'gold', delay: '0.9s', duration: '3.9s' },
  { left: '40.2%', top: '56%', tone: 'pink', delay: '1.7s', duration: '4.8s' },
  { left: '45.5%', top: '59%', tone: 'gold', delay: '0.3s', duration: '5.3s' },
  { left: '52.2%', top: '58%', tone: 'peach', delay: '1.4s', duration: '4.4s' },
  { left: '58.4%', top: '48%', tone: 'gold', delay: '2.3s', duration: '5.0s' },
  { left: '62.2%', top: '52%', tone: 'pink', delay: '0.8s', duration: '4.1s' },
  { left: '64.5%', top: '61%', tone: 'gold', delay: '1.9s', duration: '5.5s' },
  { left: '74.5%', top: '45%', tone: 'peach', delay: '0.6s', duration: '4.7s' },
  { left: '84.8%', top: '39%', tone: 'gold', delay: '1.5s', duration: '4.3s' },
  { left: '88.2%', top: '34%', tone: 'pink', delay: '2.6s', duration: '5.2s' },
  { left: '87.0%', top: '46%', tone: 'gold', delay: '0.2s', duration: '4.0s' },
  { left: '16.5%', top: '76%', tone: 'gold', delay: '1.2s', duration: '4.9s' },
  { left: '80.2%', top: '81%', tone: 'pink', delay: '0.7s', duration: '4.5s' },
];

/**
 * Softly illuminating and dimming architectural city windows across the towers.
 */
export const CityWindowsOverlay: React.FC = () => {
  return (
    <div className="vc-city-windows" aria-hidden="true">
      {CITY_WINDOWS.map((win, idx) => (
        <span
          key={idx}
          className={`vc-win-dot vc-win-dot--${win.tone}`}
          style={{
            left: win.left,
            top: win.top,
            animationDelay: win.delay,
            animationDuration: win.duration,
          }}
        />
      ))}
    </div>
  );
};
