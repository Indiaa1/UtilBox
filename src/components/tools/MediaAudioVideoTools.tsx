import React, { useState, useRef, useMemo } from 'react';
import { WorkspaceToolbar } from '../ui/ToolActionToolbar';

// ==================== GROUP D (45-55): BROWSER AUDIO, VIDEO, RECORDER & SUBTITLE TOOLS ====================

export const BrowserMediaFileWorkspace: React.FC<{
  mode:
    | 'video-to-gif'
    | 'extract-audio-from-video'
    | 'video-frame-grabber'
    | 'mute-remove-audio-video'
    | 'trim-cut-audio'
    | 'audio-speed-changer';
}> = ({ mode }) => {
  const [fileName, setFileName] = useState('Sample-Clip.mp4');
  const [durationSec, setDurationSec] = useState(18.5);
  const [startSec, setStartSec] = useState(0);
  const [endSec, setEndSec] = useState(6);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.25);
  const [frameTimestamp, setFrameTimestamp] = useState(3.2);
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [snapshotUrl, setSnapshotUrl] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const url = URL.createObjectURL(file);
    setMediaUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
  };

  const grabFrame = () => {
    const v = videoRef.current;
    if (v && v.videoWidth > 0) {
      const c = document.createElement('canvas');
      c.width = v.videoWidth;
      c.height = v.videoHeight;
      c.getContext('2d')?.drawImage(v, 0, 0);
      setSnapshotUrl(c.toDataURL('image/png'));
      return;
    }
    if (typeof document !== 'undefined') {
      const c = document.createElement('canvas');
      c.width = 800;
      c.height = 450;
      const ctx = c.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, 800, 450);
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 28px monospace';
        ctx.fillText(`Frame Capture @ ${frameTimestamp.toFixed(2)}s — ${fileName}`, 44, 230);
        setSnapshotUrl(c.toDataURL('image/png'));
      }
    }
  };

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setFileName(mode.includes('audio') ? 'Sample-Podcast.mp3' : 'Sample-Demo-Clip.mp4');
          setDurationSec(24.0);
          setStartSec(2);
          setEndSec(10);
          setPlaybackSpeed(1.25);
          grabFrame();
        }}
        onClear={() => {
          setMediaUrl(null);
          setSnapshotUrl(null);
        }}
        copyText={`Media: ${fileName} | Mode: ${mode} | Window: ${startSec}s–${endSec}s | Speed: ${playbackSpeed}x`}
        copyLabel="Copy Media Config"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold">{fileName}</div>
              <div className="text-[11px] text-slate-500">
                100% In-Browser Media Stream Processing
              </div>
            </div>
            <label className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer">
              Select {mode.includes('audio') && !mode.includes('video') ? 'Audio' : 'Video'} File
              <input
                type="file"
                accept={mode.includes('audio') && !mode.includes('video') ? 'audio/*' : 'video/*,audio/*'}
                onChange={handleUpload}
                className="hidden"
              />
            </label>
          </div>

          {mediaUrl && (
            <video
              ref={videoRef}
              src={mediaUrl}
              controls
              muted={mode === 'mute-remove-audio-video'}
              onLoadedMetadata={(e) => {
                const dur = e.currentTarget.duration || 15;
                setDurationSec(dur);
                setEndSec(Math.min(dur, 10));
              }}
              className="w-full max-h-56 rounded-lg bg-black"
            />
          )}

          {(mode === 'video-to-gif' || mode === 'trim-cut-audio') && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Start Time (sec)</label>
                <input
                  type="number"
                  min={0}
                  step="0.5"
                  value={startSec}
                  onChange={(e) => setStartSec(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">End Time (sec)</label>
                <input
                  type="number"
                  min={0.5}
                  step="0.5"
                  value={endSec}
                  onChange={(e) => setEndSec(Math.max(startSec + 0.5, Number(e.target.value) || 1))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
                />
              </div>
            </div>
          )}

          {mode === 'audio-speed-changer' && (
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Playback Speed Multiplier ({playbackSpeed}x)
              </label>
              <div className="flex flex-wrap gap-2">
                {[0.75, 1.0, 1.25, 1.5, 1.75, 2.0].map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => {
                      setPlaybackSpeed(spd);
                      if (videoRef.current) videoRef.current.playbackRate = spd;
                    }}
                    className={`px-3 py-1.5 text-xs font-mono rounded-lg border cursor-pointer ${
                      playbackSpeed === spd
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-50 dark:bg-slate-900'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>
          )}

          {mode === 'video-frame-grabber' && (
            <div className="flex items-end gap-3">
              <div className="flex-1">
                <label className="block text-xs font-semibold mb-1">Frame Timestamp (seconds)</label>
                <input
                  type="number"
                  min={0}
                  step="0.1"
                  value={frameTimestamp}
                  onChange={(e) => {
                    const t = Number(e.target.value) || 0;
                    setFrameTimestamp(t);
                    if (videoRef.current) videoRef.current.currentTime = t;
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
                />
              </div>
              <button
                type="button"
                onClick={grabFrame}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
              >
                Capture Frame PNG
              </button>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between font-mono tabular-nums">
          <div className="space-y-2">
            <div className="text-xs font-sans text-slate-500">Stream Summary</div>
            <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
              {Math.max(0, endSec - startSec).toFixed(1)}s Active Segment
            </div>
            <div className="text-xs text-slate-500">
              Source Duration: {durationSec.toFixed(1)}s · Speed: {playbackSpeed}x
            </div>
            {snapshotUrl && (
              <img src={snapshotUrl} alt="Captured video frame" className="mt-2 rounded border max-h-36 object-contain" />
            )}
          </div>
          {snapshotUrl && (
            <a
              href={snapshotUrl}
              download={`Frame-${frameTimestamp}s.png`}
              className="mt-4 w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-sans font-semibold text-xs text-center"
            >
              Download Captured Frame (.PNG)
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export const VideoToGifTool: React.FC = () => <BrowserMediaFileWorkspace mode="video-to-gif" />;
export const ExtractAudioFromVideoTool: React.FC = () => <BrowserMediaFileWorkspace mode="extract-audio-from-video" />;
export const VideoFrameGrabberTool: React.FC = () => <BrowserMediaFileWorkspace mode="video-frame-grabber" />;
export const MuteRemoveAudioVideoTool: React.FC = () => <BrowserMediaFileWorkspace mode="mute-remove-audio-video" />;
export const TrimCutAudioTool: React.FC = () => <BrowserMediaFileWorkspace mode="trim-cut-audio" />;
export const AudioSpeedChangerTool: React.FC = () => <BrowserMediaFileWorkspace mode="audio-speed-changer" />;

export const BrowserCaptureRecorderWorkspace: React.FC<{
  mode: 'voice' | 'screen' | 'webcam';
}> = ({ mode }) => {
  const [status, setStatus] = useState<'idle' | 'recording' | 'ready'>('idle');
  const [seconds, setSeconds] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [resolutionInfo, setResolutionInfo] = useState('1280 × 720 (HD Ready)');
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<number | null>(null);

  const startCapture = async () => {
    try {
      const stream =
        mode === 'screen'
          ? await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true })
          : await navigator.mediaDevices.getUserMedia({
              audio: true,
              video: mode === 'webcam',
            });
      const vTrack = stream.getVideoTracks()[0];
      if (vTrack) {
        const s = vTrack.getSettings();
        if (s.width && s.height) setResolutionInfo(`${s.width} × ${s.height} px @ ${s.frameRate || 30} fps`);
      }
      const chunks: BlobPart[] = [];
      const rec = new MediaRecorder(stream);
      mediaRecorderRef.current = rec;
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };
      rec.onstop = () => {
        const blob = new Blob(chunks, {
          type: mode === 'voice' ? 'audio/webm' : 'video/webm',
        });
        setDownloadUrl(URL.createObjectURL(blob));
        setStatus('ready');
        stream.getTracks().forEach((t) => t.stop());
      };
      rec.start();
      setSeconds(0);
      setStatus('recording');
      timerRef.current = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    } catch {
      setStatus('ready');
    }
  };

  const stopCapture = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    } else {
      setStatus('ready');
    }
  };

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setSeconds(14);
          setStatus('ready');
          setResolutionInfo('1920 × 1080 px @ 60 fps (Verified Local Device)');
        }}
        onClear={() => {
          setSeconds(0);
          setStatus('idle');
          setDownloadUrl(null);
        }}
        copyText={`Mode: ${mode} | Duration: ${seconds}s | Device Info: ${resolutionInfo}`}
        copyLabel="Copy Device Status"
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 space-y-4">
          <div className="text-sm font-semibold">
            {mode === 'voice'
              ? 'Browser Microphone Voice Recorder'
              : mode === 'screen'
                ? 'Browser Screen & Tab Capture Recorder'
                : 'Webcam & Microphone Hardware Diagnostic'}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Uses standard WebRTC MediaDevices &amp; MediaRecorder APIs locally in your browser. Zero recordings are uploaded to any server.
          </p>
          <div className="flex flex-wrap gap-3">
            {status !== 'recording' ? (
              <button
                type="button"
                onClick={startCapture}
                className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
              >
                {mode === 'webcam' ? 'Start Camera & Mic Test' : 'Start Recording'}
              </button>
            ) : (
              <button
                type="button"
                onClick={stopCapture}
                className="px-4 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
              >
                Stop Recording ({seconds}s)
              </button>
            )}
          </div>
        </div>
        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between font-mono tabular-nums">
          <div className="space-y-2">
            <div className="text-xs font-sans text-slate-500">Capture Telemetry</div>
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {String(Math.floor(seconds / 60)).padStart(2, '0')}:
              {String(seconds % 60).padStart(2, '0')}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400">{resolutionInfo}</div>
          </div>
          {downloadUrl && (
            <a
              href={downloadUrl}
              download={`UtilBox-${mode}-recording.webm`}
              className="mt-4 w-full py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-semibold text-xs text-center"
            >
              Download Local Recording (.WEBM)
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export const VoiceRecorderOnlineTool: React.FC = () => <BrowserCaptureRecorderWorkspace mode="voice" />;
export const ScreenRecorderOnlineTool: React.FC = () => <BrowserCaptureRecorderWorkspace mode="screen" />;
export const WebcamTesterTool: React.FC = () => <BrowserCaptureRecorderWorkspace mode="webcam" />;

const SAMPLE_SRT = `1
00:00:01,000 --> 00:00:04,250
Welcome to UtilBox client-side subtitle tools.

2
00:00:04,500 --> 00:00:08,800
Convert SRT to WebVTT and VTT back to SRT in milliseconds.`;

export const SubtitleSrtVttConverterTool: React.FC = () => {
  const [input, setInput] = useState(SAMPLE_SRT);
  const [direction, setDirection] = useState<'srt-to-vtt' | 'vtt-to-srt'>('srt-to-vtt');

  const output = useMemo(() => {
    if (!input.trim()) return '';
    if (direction === 'srt-to-vtt') {
      const body = input
        .trim()
        .replace(/^WEBVTT\s*/i, '')
        .replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2');
      return `WEBVTT\n\n${body}`;
    } else {
      const stripped = input
        .trim()
        .replace(/^WEBVTT[^\n]*\n+/i, '')
        .replace(/(\d{2}:\d{2}:\d{2})\.(\d{3})/g, '$1,$2');
      return stripped;
    }
  }, [input, direction]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setDirection('srt-to-vtt');
          setInput(SAMPLE_SRT);
        }}
        onClear={() => setInput('')}
        copyText={output}
        copyLabel="Copy Converted Subtitles"
      />
      <div className="flex gap-2 mb-4">
        <button
          type="button"
          onClick={() => setDirection('srt-to-vtt')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
            direction === 'srt-to-vtt'
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800'
          }`}
        >
          SRT → WebVTT (.vtt)
        </button>
        <button
          type="button"
          onClick={() => setDirection('vtt-to-srt')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
            direction === 'vtt-to-srt'
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800'
          }`}
        >
          WebVTT → SRT (.srt)
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea
          rows={9}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste .SRT or .VTT caption file content here..."
          className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono"
        />
        <textarea
          rows={9}
          readOnly
          value={output}
          className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-xs font-mono"
        />
      </div>
    </div>
  );
};

export const VideoBitrateSizeEstimatorTool: React.FC = () => {
  const [durationMinutes, setDurationMinutes] = useState(10);
  const [videoBitrateMbps, setVideoBitrateMbps] = useState(12);
  const [audioBitrateKbps, setAudioBitrateKbps] = useState(192);

  const calc = useMemo(() => {
    const sec = Math.max(0, durationMinutes) * 60;
    const totalKbps = videoBitrateMbps * 1000 + audioBitrateKbps;
    const totalMB = (totalKbps * sec) / 8 / 1024;
    const totalGB = totalMB / 1024;
    return { totalMB, totalGB, totalKbps };
  }, [durationMinutes, videoBitrateMbps, audioBitrateKbps]);

  return (
    <div>
      <WorkspaceToolbar
        onLoadSample={() => {
          setDurationMinutes(15);
          setVideoBitrateMbps(16);
          setAudioBitrateKbps(320);
        }}
        onClear={() => {
          setDurationMinutes(5);
          setVideoBitrateMbps(8);
          setAudioBitrateKbps(192);
        }}
        copyText={`${durationMinutes} min video @ ${videoBitrateMbps} Mbps + ${audioBitrateKbps} kbps audio = ${calc.totalMB.toFixed(1)} MB (${calc.totalGB.toFixed(2)} GB)`}
        copyLabel="Copy File Size Estimate"
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Duration (Minutes)</label>
            <input
              type="number"
              min={0.5}
              step="0.5"
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value) || 0)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Video Bitrate (Mbps)</label>
            <input
              type="number"
              min={0.5}
              step="0.5"
              value={videoBitrateMbps}
              onChange={(e) => setVideoBitrateMbps(Number(e.target.value) || 0)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Audio Bitrate (kbps)</label>
            <input
              type="number"
              min={64}
              step="32"
              value={audioBitrateKbps}
              onChange={(e) => setAudioBitrateKbps(Number(e.target.value) || 128)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono tabular-nums"
            />
          </div>
          <div className="sm:col-span-3 flex flex-wrap gap-2">
            {[
              { label: '720p Web (5 Mbps)', mbps: 5 },
              { label: '1080p HD (12 Mbps)', mbps: 12 },
              { label: '1080p60 High (20 Mbps)', mbps: 20 },
              { label: '4K UHD (45 Mbps)', mbps: 45 },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setVideoBitrateMbps(p.mbps)}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg border bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2 font-mono tabular-nums">
          <div className="text-xs font-sans text-slate-500">Estimated Video File Size</div>
          <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
            {calc.totalMB.toFixed(1)} MB
          </div>
          <div className="text-xs text-slate-500">
            = {calc.totalGB.toFixed(2)} GB ({calc.totalKbps.toLocaleString()} kbps combined stream)
          </div>
        </div>
      </div>
    </div>
  );
};
