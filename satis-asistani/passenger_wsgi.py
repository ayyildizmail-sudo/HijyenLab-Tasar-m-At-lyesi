"""cPanel "Setup Python App" (Passenger) giriş noktası: panel.hijyenlab.com bu dosyadaki `application`'ı çalıştırır."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import veritabani as vt  # noqa: E402

vt.kur()

from panel import app as application  # noqa: E402,F401
