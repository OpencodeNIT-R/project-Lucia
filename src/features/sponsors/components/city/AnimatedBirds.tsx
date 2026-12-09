import React from 'react';

const BirdSilhouette: React.FC<{ delay?: string; size?: number }> = ({
  delay = '0s',
  size = 16,
}) => (
  <svg
    width={size}
    height={size * 0.6}
    viewBox="0 0 28 16"
    fill="none"
    className="vc-bird-svg"
    style={{ animationDelay: delay }}
  >
    <path
      d="M2 10C6 3 11 3 14 9C17 3 22 3 26 10"
      stroke="#582c61"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Multiple flocks of small birds flying across the sunset on curved flight paths
 * with subtle wing-flapping animations and staggered entry intervals.
 */
export const AnimatedBirds: React.FC = () => {
  return (
    <div className="vc-birds-layer" aria-hidden="true">
      <div className="vc-flock vc-flock--1">
        <BirdSilhouette delay="0s" size={18} />
        <BirdSilhouette delay="-0.35s" size={14} />
        <BirdSilhouette delay="-0.7s" size={15} />
        <BirdSilhouette delay="-0.2s" size={12} />
      </div>

      <div className="vc-flock vc-flock--2">
        <BirdSilhouette delay="-0.15s" size={15} />
        <BirdSilhouette delay="-0.5s" size={12} />
        <BirdSilhouette delay="-0.85s" size={13} />
      </div>

      <div className="vc-flock vc-flock--3">
        <BirdSilhouette delay="-0.4s" size={13} />
        <BirdSilhouette delay="-0.75s" size={11} />
        <BirdSilhouette delay="-0.1s" size={12} />
      </div>
    </div>
  );
};
