export TMPDIR=/dev/shm/tmp IP=2; cd /dev/shm/s12; B=/tmp/claude-0/s/063606834060/scratchpad/bl/v/bin/python
while pgrep -f "sahne.py film" >/dev/null; do sleep 5; done
for i in 0 1 2; do $B maske.py film $i:870:3 mk 16 50 > m$i.log 2>&1 & done; wait
