import React from 'react';

/**
 * Two ultra-subtle pastel sunset cloud layers drifting horizontally at distinct speeds.
 */
export const AnimatedClouds: React.FC = () => {
  return (
    <div className="vc-clouds-layer" aria-hidden="true">
      <div className="vc-cloud-band vc-cloud-band--slow">
        <span className="vc-cloud vc-cloud--1" />
        <span className="vc-cloud vc-cloud--2" />
        <span className="vc-cloud vc-cloud--3" />
      </div>
      <div className="vc-cloud-band vc-cloud-band--mid">
        <span className="vc-cloud vc-cloud--4" />
        <span className="vc-cloud vc-cloud--5" />
      </div>
    </div>
  );
};
