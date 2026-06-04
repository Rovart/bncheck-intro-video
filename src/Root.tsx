import React from 'react';
import {Composition} from 'remotion';
import {BncheckSaasVideo} from './BncheckSaasVideo';

export const videoConfig = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 1200,
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BncheckSaasVideo"
      component={BncheckSaasVideo}
      durationInFrames={videoConfig.durationInFrames}
      fps={videoConfig.fps}
      width={videoConfig.width}
      height={videoConfig.height}
      defaultProps={{}}
    />
  );
};
