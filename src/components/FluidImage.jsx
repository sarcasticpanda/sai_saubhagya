import { useId, useState } from 'react';

const SHAPE_A = 'M .16 .07 C .29 -.01 .40 .06 .51 .035 C .67 -.015 .79 .04 .86 .13 C .98 .22 .93 .36 .96 .48 C 1.02 .62 .95 .79 .84 .88 C .73 .98 .56 .94 .45 .97 C .27 1.02 .11 .95 .06 .82 C -.01 .67 .07 .54 .04 .42 C .01 .27 .05 .15 .16 .07 Z';

function StillLife({ motif }) {
  const plate = motif === 'catering' || motif === 'satvik';

  return (
    <svg className="fluid-still-life" viewBox="0 0 600 520" fill="none" aria-hidden="true">
      <ellipse cx="303" cy="411" rx="176" ry="25" fill="#241D14" opacity=".12" />
      {plate ? (
        <>
          <ellipse cx="303" cy="278" rx="192" ry="160" fill="#E7D5B8" />
          <ellipse cx="303" cy="266" rx="180" ry="150" fill="#F8F0E0" stroke="#9A7526" strokeWidth="5" />
          <ellipse cx="303" cy="266" rx="160" ry="131" stroke="#C5AC79" strokeWidth="2" />
          <ellipse cx="230" cy="223" rx="58" ry="54" fill={motif === 'satvik' ? '#74875B' : '#A55331'} />
          <ellipse cx="230" cy="223" rx="46" ry="42" fill={motif === 'satvik' ? '#A9B47B' : '#C97A42'} />
          <ellipse cx="363" cy="221" rx="58" ry="54" fill="#D2B870" />
          <ellipse cx="363" cy="221" rx="46" ry="42" fill="#E6CF8F" />
          <ellipse cx="298" cy="318" rx="92" ry="48" fill="#D2A66D" />
          <path d="M218 319c42-44 113-47 161-5-45 35-112 45-161 5Z" fill="#E9C798" />
          <path d="M207 317c45-28 126-33 171-6" stroke="#F9E8C8" strokeWidth="4" strokeLinecap="round" />
          <path d="M180 327c-33-25-38-58-15-89M420 310c33-24 39-56 20-79" stroke="#6D835E" strokeWidth="10" strokeLinecap="round" />
          <path d="M163 252c-22-17-42-13-54 3 16 15 38 14 54-3ZM438 246c18-20 42-18 53-3-15 20-38 21-53 3Z" fill="#72885D" />
        </>
      ) : motif === 'kitchen' ? (
        <>
          <ellipse cx="300" cy="295" rx="193" ry="107" fill="#9B6550" />
          <ellipse cx="300" cy="283" rx="181" ry="102" fill="#D3AF7B" stroke="#644936" strokeWidth="9" />
          <ellipse cx="300" cy="280" rx="143" ry="72" fill="#EFCE91" />
          <path d="M144 191c38-25 96-22 127 10M357 201c39-33 88-30 119-10" stroke="#F8E8C8" strokeWidth="8" strokeLinecap="round" />
          <path d="M478 282h85M37 282h85" stroke="#6C5844" strokeWidth="22" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M217 174c0-92 170-92 170 0" stroke="#566B53" strokeWidth="15" strokeLinecap="round" />
          <path d="M194 164h216l-24 206c-4 24-16 36-39 36H257c-23 0-36-12-39-36l-24-206Z" fill="#8C9F7F" stroke="#3D5746" strokeWidth="7" />
          <path d="M206 223h192M213 281h179M220 339h164" stroke="#E8E2CB" strokeWidth="14" strokeLinecap="round" />
          <path d="M221 238h166M226 296h156M233 354h141" stroke="#567459" strokeWidth="3" />
          <ellipse cx="301" cy="171" rx="108" ry="26" fill="#B1C0A2" stroke="#3D5746" strokeWidth="7" />
          <ellipse cx="301" cy="167" rx="79" ry="10" stroke="#E2E9D6" strokeWidth="3" />
          <path d="M204 185c-14 1-20 11-20 30v72M400 185c14 1 20 11 20 30v72" stroke="#405A46" strokeWidth="6" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export default function FluidImage({ src, alt, motif = 'tiffin', className = '', priority = false }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const failed = failedSrc === src;
  const shapeId = useId().replace(/:/g, '');

  return (
    <div className={`fluid-photo fluid-photo--${motif} ${className}`}>
      <svg className="fluid-shape-defs" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={shapeId} clipPathUnits="objectBoundingBox">
            <path d={SHAPE_A} />
          </clipPath>
        </defs>
      </svg>
      <div className="fluid-photo-mask" style={{ clipPath: `url(#${shapeId})` }}>
        {src && !failed ? (
          <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" onError={() => setFailedSrc(src)} />
        ) : (
          <StillLife motif={motif} />
        )}
      </div>
      <svg className="fluid-outline" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={SHAPE_A} />
      </svg>
    </div>
  );
}
