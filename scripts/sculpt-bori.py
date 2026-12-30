"""Sculpt Bori in metres, facing -Z. Rebuild the compact game mesh with
NumPy, SciPy and scikit-image. Bone order is shared with src/puppy.js."""
from pathlib import Path
import numpy as np
from skimage.measure import marching_cubes

step = .006
origin = [-.264, -.018, -.576]
X, y, z = np.ogrid[-44:45, 0:145, 0:200]
X, y, z = X.astype('f')*step, y.astype('f')*step+origin[1], z.astype('f')*step+origin[2]
x = abs(X)

def union(a,b,k=.02):
    return np.minimum(a,b) - np.maximum(k-abs(a-b),0)**2/(4*k)

def sculpt(cx,cy,cz,w,h,d,angle=0, ax=None):
    # Elliptical sections, with smooth joins at muscle insertions.
    c,s=np.cos(angle),np.sin(angle)
    u,v=y-cy,z-cz
    return (np.sqrt(((x if ax is None else ax)-cx)**2/w**2+
                    ((u*c+v*s)/h)**2+((v*c-u*s)/d)**2)-1)*min(w,h,d)

def ramp(a,b,t):
    u=np.clip((t-a)/(b-a),0,1)
    return u*u*(3-2*u)

body=sculpt(0,.342,.007,.128,.147,.313,.03)
body=union(body,sculpt(0,.34,-.133,.134,.168,.175),.039)
body=union(body,sculpt(0,.341,.181,.132,.145,.156),.03)
body=union(body,sculpt(0,.436,-.201,.133,.19,.13,-.39),.046)
# The brisket and the longer mane below the jaw.
body=union(body,sculpt(0,.366,-.229,.12,.155,.102,-.36),.036)
head=sculpt(0,.561,-.278,.162,.151,.157,-.18)
head=union(head,sculpt(.079,.525,-.303,.101,.096,.117),.035)
head=union(head,sculpt(.108,.505,-.278,.081,.064,.08),.025)
head=union(head,sculpt(.066,.604,-.372,.067,.041,.044),.017)
head=union(head,sculpt(0,.543,-.404,.076,.064,.102,-.21),.023)
head=union(head,sculpt(.032,.507,-.442,.054,.045,.067,.11),.017)
head=union(head,sculpt(.063,.497,-.398,.055,.04,.048),.019)
# Recess eyes into the brow and cut a shallow smile up into each cheek.
socket=sculpt(.075,.566,-.419,.043,.034,.034)
head=-union(-head,socket,.009)
body=union(body,head,.034)
def ear():
    t=np.clip((y-.62)/.19,0,1)
    offset=x-.104-.038*t
    depth=z+.25-.025*t-.19*offset
    w=.084*(1-.88*t**1.45)*(.61+.39*ramp(.586,.686,y))
    profile=np.sqrt((offset/w)**2+(depth/(w*.52+.005))**2)
    outside=np.maximum((profile-1)*w*.6,abs(y-.691)-.112)
    outside=union(outside,sculpt(.142,.802,-.225,.014,.013,.011),.006)
    inside=np.maximum((np.sqrt((offset/(w*.68))**2+((depth+w*.48)/(w*.53))**2)-1)*w*.5,
                      abs(y-.717)-.061)
    return -union(-outside,inside,.007)
body=union(body,ear(),.038)
# Front elbow, rear stifle and hock bend in different directions.
for front in [True,False]:
    if front:
        thigh=sculpt(.093,.288,-.141,.063,.114,.073,.28)
        calf=sculpt(.096,.147,-.132,.038,.099,.042,-.32)
        hock=sculpt(.096,.072,-.158,.034,.061,.035,-.19)
        paw=-.18
    else:
        thigh=sculpt(.091,.272,.167,.073,.135,.088,-.44)
        calf=sculpt(.098,.163,.196,.05,.105,.057,-.89)
        hock=sculpt(.098,.084,.239,.034,.068,.035,.36)
        paw=.207
    limb=union(union(thigh,calf,.021),hock,.015)
    pad=sculpt(.098,.038,paw,.046,.037,.055)
    for i in range(4):
        mid=abs(i-1.5)<1
        pad=union(pad,sculpt(.098+(i-1.5)*.022,.023,paw-(.043 if mid else .033),.013,.022,.026),.005)
    body=union(body,union(limb,pad,.013),.036)
body=np.maximum(body,.002-y)
# Separate curved brush to keep the tail free of the back as it wags.
points=np.array([[.373,.258],[.415,.342],[.49,.393],[.564,.377],
                 [.598,.305],[.585,.225],[.547,.175]],dtype='f')
tail=10
for i,(a,b) in enumerate(zip(points,points[1:])):
    v=b-a
    t=np.clip(((y-a[0])*v[0]+(z-a[1])*v[1])/np.dot(v,v),0,1)
    radius=np.interp(i+t,np.arange(7),[.037,.053,.068,.075,.073,.061,.032])
    dist=np.sqrt(X*X+(y-a[0]-t*v[0])**2+(z-a[1]-t*v[1])**2)-radius
    tail=union(tail,dist,.009)
def surface(field):
    p,f,n,_=marching_cubes(field,0,spacing=(step,)*3,allow_degenerate=False)
    p+=origin
    a,b,c=p[f[:200]].transpose(1,0,2)
    if np.sum(np.cross(b-a,c-a)*n[f[:200,0]])>0:f=f[:,::-1]
    return p,f
p,f=surface(body)
q,g=surface(tail)
faces=np.vstack((f,g+len(p)))
vertices=np.vstack((p,q))
X,y,z=vertices.T
x=abs(X)
is_tail=np.arange(len(y))>=len(p)
weights=np.zeros((len(y),27))
def split(a,b,v):
    weights[:,b]+=weights[:,a]*v
    weights[:,a]*=1-v
weights[:,0]=1
# pelvis, rib cage, neck, skull
split(0,1,ramp(.21,-.12,z))
split(1,2,ramp(.346,.51,y)*ramp(-.04,-.22,z))
split(2,3,ramp(.417,.558,y)+ramp(-.306,-.405,z)*(1-ramp(.417,.558,y)))
weights[:,3]+=weights[:,2]*ramp(-.28,-.35,z)
weights[:,2]*=1-ramp(-.28,-.35,z)
for side in [0,1]:
    mask=(X<0) if side==0 else (X>=0)
    split(3,4+side,ramp(.641,.737,y)*ramp(.042,.115,x)*mask*ramp(-.355,-.271,z))
    for j in [0,1]:
        i=6+side*8+j*4
        region=(ramp(-.006,.09,z) if j else ramp(-.02,-.108,z)*ramp(-.335,-.21,z))
        use=mask*region*ramp(.393,.232,y)*ramp(.02,.087,x)
        use=np.maximum(use,mask*(z>0 if j else z<0)*ramp(.226,.149,y))
        weights*=1-use[:,None]
        weights[:,i]=use
        split(i,i+1,ramp(.255,.156,y) if j==0 else ramp(.253,.174,y-.29*(z-.126)))
        split(i+1,i+2,ramp(.12,.064,y) if j==0 else ramp(.155,.077,y-.16*(z-.23)))
        split(i+2,i+3,ramp(.079,.035,y))
weights[is_tail]=0
path=np.linalg.norm(q[:,None,1:]-points[None],axis=2)
# Smooth nearest-segment weights over the five moving tail links.
for i in range(5):
    weights[is_tail,22+i]=np.exp(-((path[:,i]+path[:,i+1])/.145)**2)
weights[is_tail,26]+=np.exp(-(path[:,6]/.085)**2)
weights/=weights.sum(axis=1,keepdims=True)
indices=weights.argsort(axis=1)[:,-4:][:,::-1]
strength=np.take_along_axis(weights,indices,axis=1)
strength=np.rint(255*strength/strength.sum(axis=1,keepdims=True)).astype(int)
strength[:,0]+=255-strength.sum(axis=1)
# Pigment follows the muzzle, eyebrow islands, cheek ruff, brisket and socks.
def mix(a,b,t):
    return np.asarray(a)+(np.asarray(b)-a)*t[:,None]
white=np.array([255,242,214])
ochre=mix([224,136,60],[152,66,27],ramp(.16,.48,y)*ramp(-.3,.24,z))
ochre=mix(ochre,[184,78,28],ramp(.44,.68,y))
cream=ramp(.298,.208,y)*ramp(.26,-.02,z)
cream=np.maximum(cream,ramp(.136,.086,y))
cream=np.maximum(cream,ramp(-.241,-.303,z)*ramp(.504,.375,y)*ramp(.15,.07,x))
blaze=.011+.052*ramp(.644,.496,y)+.012*ramp(.652,.714,y)
mask=ramp(.546,.512,y-.036*ramp(.071,.16,x))
mask=np.maximum(mask,ramp(blaze+.01,blaze-.004,x)*ramp(.723,.68,y))
brow=np.sqrt(((x-.073)/.033)**2+((y-.614+.21*(x-.073))/.016)**2)
mask=np.maximum(mask,.87*ramp(1.55,.45,brow))
cream=np.maximum(cream,mask*ramp(-.206,-.348,z)*ramp(.44,.49,y))
color=mix(ochre,white,cream)
eye=np.sqrt(((x-.074)/.044)**2+((y-.568)/.034)**2)
color=mix(color,[87,39,22],.83*ramp(1.3,.65,eye)*ramp(-.351,-.4,z))
t=np.clip((y-.62)/.19,0,1)
dx=x-.104-.038*t
dz=z+.25-.025*t-.19*dx
w=.084*(1-.88*t**1.45)
inside=ramp(.8,.45,abs(dx)/w)*ramp(.657,.695,y)*ramp(.8,.77,y)*ramp(.009,-.003,dz)
color=mix(color,[118,53,31],ramp(.66,.8,y))
color=mix(color,[241,159,134],inside)
color[is_tail]=mix([198,99,36],white,ramp(.327,.216,z[is_tail]))
rng=np.random.default_rng(219)
color=np.clip(color+rng.normal(0,3.6,(len(color),1)),0,255)
length=6+6*ramp(.11,.275,y)+5*ramp(.1,.176,x)
length=mix(length[:,None],np.array([2.6]),ramp(-.306,-.41,z))[:,0]
length[is_tail]=19
length*=1-.68*ramp(.632,.771,y)
# Small quantized sections are interleaved only after web decompression.
target=Path(__file__).resolve().parents[1]/'src/bori.pelt'
with target.open('wb') as file:
    np.array([len(vertices),len(faces)],'<u4').tofile(file)
    faces.astype('<u4' if len(vertices)>65535 else '<u2').tofile(file)
    np.rint(vertices*30000).astype('<i2').tofile(file)
    np.column_stack((color,length,indices,strength)).astype('u1').tofile(file)
print(target.name,len(vertices),'vertices',len(faces),'triangles',target.stat().st_size,'bytes')
