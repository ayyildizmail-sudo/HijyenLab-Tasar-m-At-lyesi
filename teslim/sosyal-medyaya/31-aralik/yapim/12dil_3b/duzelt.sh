export TMPDIR=/dev/shm/tmp IP=2; cd /dev/shm/s12; B=/tmp/claude-0/s/063606834060/scratchpad/bl/v/bin/python
($B sahne.py film 0:31:1 k2 10 75; $B sahne.py film 640:672:1 k2 10 75) > d1.log 2>&1 & 
$B sahne.py film 582:640:1 k2 10 75 > d2.log 2>&1 & wait
