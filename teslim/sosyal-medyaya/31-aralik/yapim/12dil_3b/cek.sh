export TMPDIR=/dev/shm/tmp IP=2; cd /dev/shm/s12
B=/tmp/claude-0/s/063606834060/scratchpad/bl/v/bin/python
$B sahne.py film 0:870:2 k 10 75 > a2.log 2>&1 & $B sahne.py film 1:870:2 k 10 75 > b2.log 2>&1 & wait
