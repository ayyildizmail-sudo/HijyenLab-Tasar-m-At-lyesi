# $1 en $2 boy $3 ornek $4 onek
k(){ ZEMIN=$2 P=$3 AN=6 G=30000 E=$4 LENS=77 timeout 118 v/bin/python sahne2.py $1 $W $H $N 2>&1 | grep -iE 'error|Traceb'; }
W=$1;H=$2;N=$3
[[ $5 == *1* ]] && k $4_1.png '#cfc4b4' '[["bos",17,1.45,42,0,-2.2]]' .12
[[ $5 == *2* ]] && k $4_2.png '#1f4a5c' '[["dresort",17,1.45,42,0,-2.2]]' .35
[[ $5 == *3* ]] && k $4_3.png '#b4532f' '[["inspera",9.7,0.5,-7,-0.6,6.0],["dresort",12.2,1.04,6,0.2,1.5],["sariyer",8.6,0.37,-5,-0.3,-3.2]]' .2
true
