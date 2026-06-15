import React from 'react';
import {Composition} from 'remotion';
import {BncheckSaasVideo} from './BncheckSaasVideo';
import {ReelCheckIn} from './ReelCheckIn';

export const videoConfig = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 1200,
};

export const reelConfig = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: 345,
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BncheckSaasVideo"
        component={BncheckSaasVideo}
        durationInFrames={videoConfig.durationInFrames}
        fps={videoConfig.fps}
        width={videoConfig.width}
        height={videoConfig.height}
        defaultProps={{}}
      />
      <Composition
        id="ReelCheckIn"
        component={ReelCheckIn}
        durationInFrames={reelConfig.durationInFrames}
        fps={reelConfig.fps}
        width={reelConfig.width}
        height={reelConfig.height}
        defaultProps={{}}
      />
    </>
  );
};
