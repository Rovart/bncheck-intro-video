import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  ArrowDown,
  Building2,
  CalendarDays,
  Check,
  Circle,
  ClipboardCheck,
  CloudUpload,
  DoorClosed,
  FileCheck2,
  Home,
  KeyRound,
  Link,
  Lock,
  Send,
  Share2,
  User,
  Users,
  type LucideIcon,
} from 'lucide-react';

const scenes = [
  {from: 0, duration: 120},
  {from: 120, duration: 110},
  {from: 230, duration: 165},
  {from: 395, duration: 160},
  {from: 555, duration: 130},
  {from: 685, duration: 100},
  {from: 785, duration: 120},
  {from: 905, duration: 295},
];

export const clamp = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

export const ease = Easing.out(Easing.cubic);

export const fade = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], {...clamp, easing: ease});

export const fadeOut = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [1, 0], {...clamp, easing: Easing.in(Easing.cubic)});

const sceneOpacity = (frame: number, duration: number, holdEnd = false) =>
  holdEnd ? fade(frame, 0, 10) : Math.min(fade(frame, 0, 10), fadeOut(frame, duration - 14, duration));

const Brand: React.FC<{light?: boolean; compact?: boolean}> = ({light = false, compact = false}) => (
  <div className={`brand ${light ? 'brand-light' : ''} ${compact ? 'brand-compact' : ''}`}>
    <Img src={staticFile('assets/logo.png')} />
    <strong>BnCheck</strong>
  </div>
);

const CloudBackground: React.FC<{washed?: boolean; floating?: boolean}> = ({washed = false, floating = false}) => (
  (() => {
    const frame = useCurrentFrame();
    const fieldStyle: React.CSSProperties = {
      transform: `translate(${Math.sin(frame / 86) * 34 + Math.sin(frame / 49) * 14}px, ${Math.cos(frame / 112) * 24 + Math.sin(frame / 73) * 12}px) scale(${1.03 + Math.sin(frame / 128) * 0.035}) rotate(${Math.sin(frame / 140) * 1.1}deg)`,
    };
    return (
      <AbsoluteFill className={`cloud-bg ${washed ? 'washed' : ''}`}>
        <div className="cloud-motion-layer" style={fieldStyle} />
        {floating ? <PortalFloat /> : null}
      </AbsoluteFill>
    );
  })()
);

const SceneShell: React.FC<{children: React.ReactNode; duration: number; className?: string; floating?: boolean; holdEnd?: boolean}> = ({
  children,
  duration,
  className = '',
  floating = false,
  holdEnd = false,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill className={`scene ${className}`} style={{opacity: sceneOpacity(frame, duration, holdEnd)}}>
      <CloudBackground floating={floating} />
      {children}
    </AbsoluteFill>
  );
};

const TypeText: React.FC<{text: string; start: number; step?: number; className?: string}> = ({text, start, step = 3, className = ''}) => {
  const frame = useCurrentFrame();
  const chars = Math.max(0, Math.min(text.length, Math.floor((frame - start) / step)));
  return <span className={className}>{text.slice(0, chars)}</span>;
};

export const BrandReveal: React.FC<{logoStart: number; textStart: number; textEnd: number; textStep?: number; className?: string}> = ({
  logoStart,
  textStart,
  textEnd,
  textStep = 3,
  className = '',
}) => {
  const frame = useCurrentFrame();
  const logoOpacity = fade(frame, logoStart, logoStart + 12);
  const logoScale = spring({frame: frame - logoStart, fps: 30, config: {damping: 13, stiffness: 142}});
  const textProgress = fade(frame, textStart, textEnd);
  const textWidth = 340;
  const lockupWidth = 116 + interpolate(textProgress, [0, 1], [0, 24 + textWidth], clamp);
  return (
    <div className={`brand-reveal ${className}`} style={{width: lockupWidth, opacity: logoOpacity}}>
      <Img src={staticFile('assets/logo.png')} style={{transform: `scale(${logoScale})`}} />
      <strong style={{width: textWidth * textProgress, marginLeft: 24 * textProgress}}>
        <TypeText text="BnCheck" start={textStart + 2} step={textStep} />
      </strong>
    </div>
  );
};

const PortalFloat: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div className="portal-float">
      {['Reservas', 'Check-in', 'Guías', 'Códigos', 'Calendario'].map((label, index) => (
        <div
          className={`float-widget fw-${index}`}
          key={label}
          style={{
            transform: `translateY(${Math.sin((frame + index * 18) / 18) * 9}px) rotate(${index % 2 === 0 ? -2 : 2}deg)`,
          }}
        >
          <span />
          <strong>{label}</strong>
        </div>
      ))}
    </div>
  );
};

export const AnimatedCheckSvg: React.FC<{className?: string; delay?: number}> = ({className = '', delay = 0}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const outline = interpolate(f, [0, 12], [0, 345.576], clamp);
  const whiteScale = interpolate(f, [12, 24], [1, 0], clamp);
  const check = interpolate(f, [24, 36], [0, 75], clamp);
  const groupScale = interpolate(f, [36, 42, 50], [1, 1.09, 1], clamp);
  return (
    <svg className={`animated-check-svg ${className}`} width="115" height="115" viewBox="0 0 133 133" xmlns="http://www.w3.org/2000/svg">
      <g className="check-group" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd" style={{transform: `scale(${groupScale})`, transformOrigin: 'center'}}>
        <circle className="filled-circle" fill="#202123" cx="66.5" cy="66.5" r="54.5" />
        <circle className="white-circle" fill="#FFFFFF" cx="66.5" cy="66.5" r="55.5" style={{transform: `scale(${whiteScale})`, transformOrigin: 'center'}} />
        <circle className="outline" stroke="#202123" strokeWidth="4" cx="66.5" cy="66.5" r="54.5" style={{strokeDasharray: `${outline}, 345.576px`}} />
        <polyline className="check-mark" stroke="#FFFFFF" strokeWidth="5.5" points="41 70 56 85 92 49" style={{strokeDasharray: `${check}, 75px`}} />
    </g>
    </svg>
  );
};

const MacShell: React.FC<{children: React.ReactNode; className?: string}> = ({children, className = ''}) => (
  <div className={`mac-shell ${className}`}>
    <div className="mac-toolbar">
      <i />
      <i />
      <i />
      <span>BnCheck</span>
    </div>
    <div className="mac-content">{children}</div>
  </div>
);

const ImageLaptop: React.FC<{src: string; className: string; imageStyle?: React.CSSProperties; containerStyle?: React.CSSProperties}> = ({
  src,
  className,
  imageStyle,
  containerStyle,
}) => (
  <div className={`image-laptop ${className}`} style={containerStyle}>
    <div className="mac-toolbar">
      <i />
      <i />
      <i />
      <span>BnCheck</span>
    </div>
    <div className="image-laptop-screen">
      <Img src={src} style={imageStyle} />
    </div>
  </div>
);

const BnPanel: React.FC<{compact?: boolean}> = ({compact = false}) => (
  <MacShell className={`bn-panel ${compact ? 'compact' : ''}`}>
    <div className="panel-nav">
      <button>Crear Nueva Reserva</button>
      <span>Completadas</span>
      <span>Depósito de arrendamientos</span>
      <span>Calendario</span>
      <span>Smart Locks</span>
    </div>
    <div className="panel-form">
      <div className="step-row">
        <b>1</b>
        <span>Detalles de reserva</span>
        <b>2</b>
        <span>Datos de huéspedes</span>
      </div>
      {['Apartamento', 'Fecha de entrada', 'Fecha de salida', 'Plataforma de pago', 'Referencia de reserva', 'Número de huéspedes'].map((field) => (
        <label key={field}>
          <span>{field}</span>
          <i />
        </label>
      ))}
    </div>
  </MacShell>
);

const FlowCard: React.FC<{label: string; index: number; Icon: LucideIcon}> = ({label, index, Icon}) => {
  const frame = useCurrentFrame();
  const start = 38 + index * 14;
  return (
    <div className="flow-card" style={{opacity: fade(frame, start, start + 10), transform: `translateY(${interpolate(frame, [start, start + 14], [28, 0], {...clamp, easing: ease})}px)`}}>
      <Icon size={24} />
      <strong>{label}</strong>
    </div>
  );
};

const DepositPanel: React.FC<{scroll?: number}> = ({scroll = 0}) => {
  const rows = Array.from({length: 14}).map((_, index) => ({
    license: ['VUT-452918-A', 'VT-391044-B', 'AT-880217-C', 'VUT-760233-D'][index % 4],
    travelers: [2, 4, 1, 3][index % 4],
    entry: `${String(4 + index).padStart(2, '0')}/07/2026`,
    stay: index % 3 === 0 ? 'Turística' : 'Temporal',
  }));

  return (
    <MacShell className="deposit-panel">
      <div className="deposit-head">
        <div>
          <h3>Depósito de arrendamientos</h3>
          <p>Reservas encontradas a partir de partes de viajeros.</p>
        </div>
        <button>Descargar presentación</button>
      </div>
      <div className="deposit-table">
        <div className="table-header">
          <span>Licencia</span>
          <span>Viajeros</span>
          <span>Entrada</span>
        </div>
        <div className="table-body" style={{transform: `translateY(${scroll}px)`}}>
          {rows.map((row, index) => (
            <div className="table-row" key={`${row.license}-${index}`}>
              <span>Licencia {row.license}</span>
              <span>{row.travelers}</span>
              <span>{row.entry}</span>
              <em>{row.stay}</em>
            </div>
          ))}
        </div>
      </div>
    </MacShell>
  );
};

const GuideEditor: React.FC<{sent?: boolean}> = ({sent = false}) => (
  <MacShell className="guide-editor-html">
    <div className="guide-left">
      {['Portada', 'Check-in', 'Normas de la casa', 'WiFi', 'Check-out'].map((item, index) => (
        <div className={index === 2 ? 'active' : ''} key={item}>
          <Circle size={9} />
          {item}
        </div>
      ))}
    </div>
    <div className="guide-main">
      <div className="editor-top">
        <strong>Normas de la casa</strong>
        <button className={sent ? 'sent' : ''}>{sent ? 'Enviado' : 'Compartir guía'}</button>
      </div>
      <label>Título de la sección<i>Normas de la casa</i></label>
      <div className="icon-grid">
        {['Info', 'Llaves', 'WiFi', 'Entrada', 'Parking', 'Normas'].map((item) => <span key={item}>{item}</span>)}
      </div>
      <div className="med-cover">
        <span>Portada</span>
      </div>
      <div className="content-block">
        <b>Texto</b>
        <p>Instrucciones claras para que el huésped llegue preparado.</p>
      </div>
    </div>
    <div className="guide-preview-phone">
      <h4>Tu apartamento</h4>
      <span>Check-in</span>
      <span>WiFi</span>
      <span>Normas</span>
    </div>
  </MacShell>
);

const CalendarPanel: React.FC = () => {
  const days: Array<number | null> = [null, null, ...Array.from({length: 31}).map((_, index) => index + 1)];
  const reservations = [
    {day: 3, span: 3, label: 'BN-482910', muted: false},
    {day: 8, span: 4, label: 'BN-730225', muted: false},
    {day: 15, span: 3, label: 'BN-118604', muted: false},
    {day: 22, span: 4, label: 'BN-906317', muted: false},
    {day: 28, span: 2, label: 'BN-441082', muted: true},
  ];
  return (
    <MacShell className="calendar-panel">
      <div className="calendar-head">
        <h3>Julio 2026</h3>
      </div>
      <div className="calendar-grid">
        {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((day) => <b key={day}>{day}</b>)}
        {days.map((day, index) => {
          const event = day === null ? undefined : reservations.find((item) => item.day === day);
          return (
            <div className={`calendar-day ${day === null ? 'empty' : ''}`} key={`${day ?? 'empty'}-${index}`}>
              <small>{day ?? ''}</small>
              {event ? <em className={event.muted ? 'muted' : ''} style={{width: `calc(${event.span * 100}% + ${(event.span - 1) * 1}px)`}}>{event.label}</em> : null}
            </div>
          );
        })}
      </div>
    </MacShell>
  );
};

const TeamWorkspacePanel: React.FC<{frame: number}> = ({frame}) => {
  const pathProgress = (start: number) => fade(frame, start, start + 18);
  return (
    <svg className="team-network" viewBox="0 0 940 560" aria-hidden="true">
      <defs>
        <filter id="nodeShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#111827" floodOpacity="0.14" />
        </filter>
      </defs>
      <g className="team-lines">
        {[
          ['M250 210 C370 126 500 120 620 143', 42],
          ['M250 210 C380 238 500 276 600 318', 50],
          ['M300 410 C420 366 510 330 600 318', 70],
          ['M300 410 C440 480 570 500 700 468', 78],
        ].map(([d, start]) => (
          <path
            key={d}
            d={d as string}
            style={{
              strokeDashoffset: 520 * (1 - pathProgress(start as number)),
              opacity: fade(frame, start as number, (start as number) + 10),
            }}
          />
        ))}
      </g>
      <g className="team-node apartment-node main" style={{opacity: fade(frame, 16, 30), transform: `translate(170px, 130px) scale(${interpolate(frame, [16, 34], [0.82, 1], clamp)})`}}>
        <rect width="160" height="160" rx="34" />
        <path d="M46 75 L80 48 L114 75 V118 H94 V88 H66 V118 H46 Z" />
      </g>
      <g className="team-node user-node user-one" style={{opacity: fade(frame, 34, 48), transform: `translate(620px, 65px) scale(${interpolate(frame, [34, 52], [0.82, 1], clamp)})`}}>
        <circle cx="78" cy="78" r="78" />
        <path d="M78 74 C96 74 110 60 110 42 C110 25 96 12 78 12 C60 12 46 25 46 42 C46 60 60 74 78 74 Z M34 132 C41 101 56 88 78 88 C100 88 115 101 122 132" />
      </g>
      <g className="team-node user-node user-two" style={{opacity: fade(frame, 48, 62), transform: `translate(600px, 240px) scale(${interpolate(frame, [48, 66], [0.82, 1], clamp)})`}}>
        <circle cx="78" cy="78" r="78" />
        <path d="M78 74 C96 74 110 60 110 42 C110 25 96 12 78 12 C60 12 46 25 46 42 C46 60 60 74 78 74 Z M34 132 C41 101 56 88 78 88 C100 88 115 101 122 132" />
      </g>
      <g className="team-node apartment-node second" style={{opacity: fade(frame, 60, 74), transform: `translate(220px, 330px) scale(${interpolate(frame, [60, 78], [0.82, 1], clamp)})`}}>
        <rect width="160" height="160" rx="34" />
        <path d="M46 75 L80 48 L114 75 V118 H94 V88 H66 V118 H46 Z" />
      </g>
      <g className="team-node user-node user-three" style={{opacity: fade(frame, 76, 90), transform: `translate(700px, 390px) scale(${interpolate(frame, [76, 94], [0.82, 1], clamp)})`}}>
        <circle cx="78" cy="78" r="78" />
        <path d="M78 74 C96 74 110 60 110 42 C110 25 96 12 78 12 C60 12 46 25 46 42 C46 60 60 74 78 74 Z M34 132 C41 101 56 88 78 88 C100 88 115 101 122 132" />
      </g>
    </svg>
  );
};

const IntroScene: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill className="scene intro-scene" style={{opacity: sceneOpacity(frame, duration)}}>
      <CloudBackground washed />
      <h1 className="present-title" style={{opacity: fadeOut(frame, 54, 72)}}>
        <TypeText text="Presentamos" start={10} step={2} />
      </h1>
      <BrandReveal logoStart={68} textStart={82} textEnd={100} textStep={2} />
    </AbsoluteFill>
  );
};

const ToolScene: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const exit = interpolate(frame, [duration - 30, duration], [1, 1.95], clamp);
  return (
    <SceneShell duration={duration} className="tool-scene" floating>
      <div className="center-copy" style={{opacity: fade(frame, 10, 28) * fadeOut(frame, duration - 38, duration), transform: `scale(${exit})`}}>
        <h2>Automatiza tu alojamiento turístico</h2>
        <p style={{opacity: fade(frame, 42, 68)}}>Reservas, huéspedes y normativa en un solo lugar</p>
      </div>
    </SceneShell>
  );
};

const PanelFlowScene: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const flowOpacity = Math.min(fade(frame, 30, 48), fadeOut(frame, 132, 150));
  const panelScale = interpolate(frame, [146, 164], [1, 0.05], clamp);
  const panelOpacity = fadeOut(frame, 154, 165);
  const flowItems = [
    ['Crea la reserva', Home],
    ['Envía el enlace', Link],
    ['El huésped completa sus datos', User],
    ['Revisa en segundos', ClipboardCheck],
    ['Envío a autoridades', CloudUpload],
  ] as const;
  return (
    <SceneShell duration={duration} className="panel-flow-scene">
      <ImageLaptop
        src={staticFile('assets/panel_completo.png')}
        className="panel-complete-wrap"
        containerStyle={{opacity: panelOpacity, transform: `scale(${panelScale})`}}
        imageStyle={{objectFit: 'cover', transform: 'translateY(-8px) scale(1.58)', transformOrigin: 'center center'}}
      />
      <div className="flow-track-horizontal" style={{opacity: flowOpacity}}>
        {flowItems.map(([label, Icon], index) => (
          <React.Fragment key={label}>
            <FlowCard label={label} Icon={Icon} index={index} />
            {index < flowItems.length - 1 ? <div className="flow-horizontal-line" style={{opacity: fade(frame, 52 + index * 12, 64 + index * 12)}} /> : null}
          </React.Fragment>
        ))}
      </div>
    </SceneShell>
  );
};

const ModelScene: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const titleOpacity = Math.min(fade(frame, 8, 24), fadeOut(frame, 66, 92));
  const panelScale = interpolate(frame, [46, 104], [0.70, 1.04], clamp);
  const scroll = interpolate(frame, [64, 132], [0, -318], clamp);
  return (
    <SceneShell duration={duration} className="model-scene-v6">
      <div className="model-lines" style={{opacity: titleOpacity}}>
        <h2 style={{opacity: fade(frame, 10, 30)}}>De los partes al modelo anual</h2>
        <h2 style={{opacity: fade(frame, 42, 68)}}>sin rehacer el trabajo.</h2>
      </div>
      <div className="deposit-stage" style={{transform: `scale(${panelScale})`, opacity: fade(frame, 40, 58) * fadeOut(frame, 138, 160)}}>
        <DepositPanel scroll={scroll} />
      </div>
    </SceneShell>
  );
};

const GuideScene: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const out = fade(frame, duration - 34, duration - 4);
  const laptopScale = interpolate(frame, [10, 46, 86, 116], [0.96, 1.05, 1.05, 0.98], clamp);
  const laptopX = interpolate(frame, [10, 46, 86, 116], [0, 34, 34, 0], clamp);
  const laptopY = interpolate(frame, [10, 46, 86, 116], [0, -16, -16, 0], clamp);
  return (
    <SceneShell duration={duration} className="guide-scene-v6">
      <h2 className="top-title" style={{opacity: fade(frame, 8, 24) * fadeOut(frame, duration - 36, duration - 12)}}>Guías listas para cada huésped</h2>
      <div
        className="guide-zoom-stage"
        style={{
          opacity: fade(frame, 10, 24) * fadeOut(frame, duration - 18, duration),
          transform: `translateX(${interpolate(out, [0, 1], [laptopX, -420], clamp)}px) translateY(${laptopY}px) scale(${interpolate(out, [0, 1], [laptopScale, 0.82], clamp)})`,
        }}
      >
        <ImageLaptop
          src={staticFile('assets/bncheck_guide_editor.png')}
          className="guide-laptop-inner"
        />
        <div className="guide-focus-dot one" style={{opacity: fade(frame, 34, 46) * fadeOut(frame, 60, 74)}} />
        <div className="guide-focus-dot two" style={{opacity: fade(frame, 72, 84) * fadeOut(frame, 104, 120)}} />
      </div>
      <div className="guide-share-trace" style={{opacity: out}} />
    </SceneShell>
  );
};

const NukiScene: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const codes = [
    ['RES-2026-041', '482910'],
    ['RES-2026-044', '730225'],
    ['RES-2026-049', '118604'],
    ['RES-2026-052', '906317'],
  ];
  return (
    <SceneShell duration={duration} className="nuki-scene">
      <h2 className="left-title">Códigos de entrada, siempre a mano</h2>
      <div className="nuki-cards">
        {codes.map(([ref, code], index) => (
          <div className="nuki-card" key={ref} style={{opacity: fade(frame, 14 + index * 10, 24 + index * 10), transform: `translateX(${interpolate(frame, [14 + index * 10, 28 + index * 10], [70, 0], clamp)}px)`}}>
            <Lock size={26} />
            <div>
              <span>Referencia de reserva</span>
              <strong>{ref}</strong>
            </div>
            <div>
              <span>Código de acceso</span>
              <strong>{code}</strong>
            </div>
          </div>
        ))}
      </div>
    </SceneShell>
  );
};

const CalendarScene: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [18, 48, 78, 104], [0.92, 1.24, 1.24, 0.98], clamp);
  const x = interpolate(frame, [18, 48, 78, 104], [0, 212, -205, 0], clamp);
  const titleOpacity = fadeOut(frame, 14, 36);
  return (
    <SceneShell duration={duration} className="calendar-scene">
      <h2 className="calendar-title" style={{opacity: titleOpacity}}>Todas tus reservas, una sola vista</h2>
      <div className="calendar-stage" style={{transform: `translateX(${x}px) scale(${scale})`}}>
        <CalendarPanel />
      </div>
    </SceneShell>
  );
};

const TeamScene: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();

  const fadeScreenStart = 112;
  const fadeScreenEnd = 142;

  const checkStart = 150;
  const checkFadeInEnd = 160;
  const checkFadeOutStart = 214;
  const checkFadeOutEnd = 230;

  const logoStart = 222;
  const textStart = 238;
  const textEnd = 258;

  const diagramScale = interpolate(frame, [112, 142], [1, 0.06], clamp);
  const diagramOpacity = fadeOut(frame, fadeScreenStart, fadeScreenEnd);

  const whiteWashOpacity = fade(frame, fadeScreenStart, fadeScreenEnd);

  const checkOpacity =
    fade(frame, checkStart, checkFadeInEnd) *
    fadeOut(frame, checkFadeOutStart, checkFadeOutEnd);

  return (
    <SceneShell duration={duration} className="team-scene" holdEnd>
      <div className="team-copy" style={{opacity: diagramOpacity}}>
        <h2>Tu equipo, conectado</h2>
        <p>Propiedades y usuarios trabajando en sincronía</p>
      </div>

      <div
        className="team-diagram-svg"
        style={{
          opacity: diagramOpacity,
          transform: `translate(-50%, -50%) scale(${diagramScale})`,
        }}
      >
        <TeamWorkspacePanel frame={frame} />
      </div>

      <AbsoluteFill
        className="team-white-wash"
        style={{opacity: whiteWashOpacity}}
      />

      <div className="success-check-svg team-check" style={{opacity: checkOpacity}}>
        <AnimatedCheckSvg delay={checkStart} />
      </div>

      <BrandReveal
        logoStart={logoStart}
        textStart={textStart}
        textEnd={textEnd}
        textStep={1}
        className="final-brand"
      />
    </SceneShell>
  );
};

const SoundBed: React.FC = () => (
  <>
    <Audio src={staticFile('audio/music.mp3')} volume={0.12} />
    <Sequence from={395 + 58} durationInFrames={98}>
      <Audio src={staticFile('audio/keyboard.mp3')} volume={0.72} />
    </Sequence>
  </>
);

export const BncheckSaasVideo: React.FC = () => {
  const {durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill className="video-root">
      <SoundBed />
      <Sequence from={scenes[0].from} durationInFrames={scenes[0].duration}><IntroScene duration={scenes[0].duration} /></Sequence>
      <Sequence from={scenes[1].from} durationInFrames={scenes[1].duration}><ToolScene duration={scenes[1].duration} /></Sequence>
      <Sequence from={scenes[2].from} durationInFrames={scenes[2].duration}><PanelFlowScene duration={scenes[2].duration} /></Sequence>
      <Sequence from={scenes[3].from} durationInFrames={scenes[3].duration}><ModelScene duration={scenes[3].duration} /></Sequence>
      <Sequence from={scenes[4].from} durationInFrames={scenes[4].duration}><GuideScene duration={scenes[4].duration} /></Sequence>
      <Sequence from={scenes[5].from} durationInFrames={scenes[5].duration}><NukiScene duration={scenes[5].duration} /></Sequence>
      <Sequence from={scenes[6].from} durationInFrames={scenes[6].duration}><CalendarScene duration={scenes[6].duration} /></Sequence>
      <Sequence from={scenes[7].from} durationInFrames={Math.max(0, durationInFrames - scenes[7].from)}><TeamScene duration={scenes[7].duration} /></Sequence>
    </AbsoluteFill>
  );
};
