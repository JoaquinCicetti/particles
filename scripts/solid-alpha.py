"""Make the keyed turntables solid (scripts/hardware-assets.sh).

The renders sit on a flat teal ground, and the hue/saturation key that
removes it also eats the modules' dark, reflective faces, which then read as
see-through. Here the silhouette comes from the raw frame instead — every
pixel that is not exactly the ground — with its holes filled, and the module
is opaque inside it; the key only softens the outline.

    python3 solid-alpha.py RAW_DIR KEYED_DIR OUT_DIR

RAW_DIR holds the cropped, scaled frames without key (RGB PNG), KEYED_DIR the
keyed and graded ones (RGBA PNG), same names. Needs numpy, scipy and
opencv-python-headless.
"""
import os
import sys

import cv2
import numpy as np
from scipy import ndimage as ndi

GROUND = np.array([33, 45, 46], float)  # the renders' ground, RGB (#212d2e after decode)
THRESHOLD = 4  # the ground is flat: anything this far from it is the module
K3 = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
K7 = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))


def silhouette(raw_rgb):
    d = np.linalg.norm(raw_rgb.astype(float) - GROUND, axis=2)
    m = (d > THRESHOLD).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, K3)  # specks
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, K7)  # hairline gaps
    m = ndi.binary_fill_holes(m).astype(np.uint8)
    n, lab, stats, _ = cv2.connectedComponentsWithStats(m)
    if n > 1:
        keep = np.zeros(n, bool)
        keep[1:] = stats[1:, cv2.CC_STAT_AREA] >= 200
        m = keep[lab].astype(np.uint8)
    return m


def main(raw_dir, keyed_dir, out_dir):
    os.makedirs(out_dir, exist_ok=True)
    names = sorted(f for f in os.listdir(keyed_dir) if f.endswith('.png'))
    for name in names:
        raw = cv2.imread(os.path.join(raw_dir, name), cv2.IMREAD_COLOR)[:, :, ::-1]
        keyed = cv2.imread(os.path.join(keyed_dir, name), cv2.IMREAD_UNCHANGED)
        m = silhouette(raw)
        core = cv2.erode(m, K3)
        edge = cv2.GaussianBlur(m.astype(float) * 255, (3, 3), 0)
        a = np.maximum(keyed[:, :, 3].astype(float) * m, edge)
        a[core > 0] = 255
        keyed[:, :, 3] = a.clip(0, 255).astype(np.uint8)
        cv2.imwrite(os.path.join(out_dir, name), keyed)
    print(f'{len(names)} frames → {out_dir}')


if __name__ == '__main__':
    main(*sys.argv[1:4])
