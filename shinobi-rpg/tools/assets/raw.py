import cv2, sys, struct, os
o = sys.argv[1]
for f in sys.argv[2:]: im = cv2.imread(f, cv2.IMREAD_UNCHANGED); im = cv2.cvtColor(im, cv2.COLOR_BGRA2RGBA if im.shape[2] == 4 else cv2.COLOR_BGR2RGBA); open(os.path.join(o, os.path.splitext(os.path.basename(f))[0] + '.raw'), 'wb').write(struct.pack('<II', im.shape[1], im.shape[0]) + im.tobytes())
