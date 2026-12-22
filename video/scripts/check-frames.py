"""check-frames.py <video.mp4>: finds out-of-place frames and lists hard cuts.
A scrambled frame jumps away from BOTH neighbours; a real cut is one jump between two steady stretches."""
import subprocess, sys
import numpy as np
W, H = 108, 192
raw = subprocess.run(['ffmpeg', '-v', 'error', '-threads', '1', '-i', sys.argv[1], '-vf', f'scale={W}:{H}:flags=area', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], capture_output=True, check=True).stdout
a = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)
d = np.abs(np.diff(a, axis=0)).mean(axis=(1, 2))
jumps = [i + 1 for i in range(len(d)) if d[i] > 6 and d[i] > 4 * np.median(d[max(0, i - 12):i + 13])]
close = [(x, y) for x, y in zip(jumps, jumps[1:]) if y - x < 12]
black = [i for i in range(len(a)) if a[i].max() < 16]
print(len(a), 'frames; jumps at', jumps)
print('SUSPECT (two jumps within 12 frames):', close)
print('black frames:', black)
