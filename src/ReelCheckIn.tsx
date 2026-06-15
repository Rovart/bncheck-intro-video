import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {
  AnimatedCheckSvg,
  BrandReveal,
  clamp,
  fade,
  fadeOut,
} from './BncheckSaasVideo';

// Vertical short / reel — 1080 x 1920
const scenes = [
  {from: 0, duration: 90}, // headline word by word
  {from: 90, duration: 95}, // "NUNCA FUE" → "TAN" → "SENCILLO"
  {from: 185, duration: 160}, // check + logo reveal
];

// Frame where the check + logo animation starts (music fades out here).
const revealStart = scenes[2].from;

// Reveals a multi-line headline word by word.
const WordHeadline: React.FC<{
  lines: string[][];
  start: number;
  step?: number;
  className?: string;
}> = ({lines, start, step = 12, className = ''}) => {
  const frame = useCurrentFrame();
  let wordIndex = 0;
  return (
    <div className={`reel-headline ${className}`}>
      {lines.map((words, lineIndex) => (
        <div className="reel-line" key={lineIndex}>
          {words.map((word, i) => {
            const appearAt = start + wordIndex * step;
            wordIndex += 1;
            const opacity = fade(frame, appearAt, appearAt + 10);
            const rise = interpolate(frame, [appearAt, appearAt + 12], [22, 0], {...clamp});
            return (
              <span
                className="reel-word"
                key={i}
                style={{opacity, transform: `translateY(${rise}px)`}}
              >
                {word}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const HeadlineScene: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const opacity = Math.min(fade(frame, 0, 8), fadeOut(frame, duration - 16, duration - 2));
  return (
    <AbsoluteFill className="reel-scene" style={{opacity}}>
      <WordHeadline
        lines={[['AUTOMATIZAR', 'TUS'], ['ALOJAMIENTOS'], ['VACACIONALES']]}
        start={8}
        step={14}
      />
    </AbsoluteFill>
  );
};

const ClaimScene: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const opacity = Math.min(fade(frame, 0, 12), fadeOut(frame, duration - 16, duration - 2));
  const rise = interpolate(frame, [0, 18], [42, 0], {...clamp});

  // Sequence: "NUNCA FUE" first, then "TAN", then "SENCILLO" written letter by letter.
  const tanAt = 22;
  const tanOpacity = fade(frame, tanAt, tanAt + 10);

  const word = 'SENCILLO';
  const sencilloAt = 40;
  const step = 3;
  const shownChars = Math.max(0, Math.min(word.length, Math.floor((frame - sencilloAt) / step)));

  return (
    <AbsoluteFill className="reel-scene" style={{opacity}}>
      <div className="reel-headline" style={{transform: `translateY(${rise}px)`}}>
        <div className="reel-line">NUNCA FUE</div>
        <div className="reel-line">
          <span style={{opacity: tanOpacity}}>TAN</span>{' '}
          <strong className="reel-bold reel-typed">
            <span className="reel-typed-ghost">{word}</span>
            <span className="reel-typed-visible">{word.slice(0, shownChars)}</span>
          </strong>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const RevealScene: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();

  const checkStart = 12;
  const checkFadeInEnd = 22;
  const checkFadeOutStart = 80;
  const checkFadeOutEnd = 96;

  const logoStart = 88;
  const textStart = 104;
  const textEnd = 124;

  const checkOpacity =
    fade(frame, checkStart, checkFadeInEnd) *
    fadeOut(frame, checkFadeOutStart, checkFadeOutEnd);

  return (
    <AbsoluteFill className="reel-scene">
      <div className="success-check-svg reel-check-svg" style={{opacity: checkOpacity}}>
        <AnimatedCheckSvg delay={checkStart} />
      </div>
      <BrandReveal
        logoStart={logoStart}
        textStart={textStart}
        textEnd={textEnd}
        textStep={1}
        className="final-brand reel-brand"
      />
    </AbsoluteFill>
  );
};

export const ReelCheckIn: React.FC = () => {
  return (
    <AbsoluteFill className="reel-root">
      <Audio
        src={staticFile('audio/music.mp3')}
        volume={(f) =>
          interpolate(f, [0, revealStart, scenes[2].from + scenes[2].duration], [0.12, 0.12, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        }
      />
      <Sequence from={scenes[0].from} durationInFrames={scenes[0].duration}>
        <HeadlineScene duration={scenes[0].duration} />
      </Sequence>
      <Sequence from={scenes[1].from} durationInFrames={scenes[1].duration}>
        <ClaimScene duration={scenes[1].duration} />
      </Sequence>
      <Sequence from={scenes[2].from} durationInFrames={scenes[2].duration}>
        <RevealScene duration={scenes[2].duration} />
      </Sequence>
    </AbsoluteFill>
  );
};
