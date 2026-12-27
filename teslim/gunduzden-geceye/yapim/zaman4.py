import math
SURE=11.0; N=330; GUN_SON=203
ss=lambda t,a,b:(lambda u:u*u*(3-2*u))(min(1,max(0,(t-a)/(b-a))))
ALEVLER=[(0,0,1.),(.10,.02,1.07),(-.09,.03,.94),(.03,-.07,1.03),(.15,.05,.97)]
def gunes(t):
    u=min(1,t/5.0); e=.55*ss(u,0,1)+.45*u; el=28-6*e+16*math.sin(math.pi*e)
    if t>5: el-=9*((t-5)/1.8)**1.3
    az=155-121*e-(max(0,t-5)*5); return az,el,1.4+.4*e
