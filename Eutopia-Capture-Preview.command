#!/bin/bash
# Eutopia4D — quick preview of a capture: same pipeline, 7,000 training steps (about 30 minutes instead of 2 hours).
# Use it to judge new photos before spending the full run. Double-click Eutopia-Capture.command afterwards for full quality.
STEPS=7000 exec "$(cd "$(dirname "$0")" && pwd)/Eutopia-Capture.command"
