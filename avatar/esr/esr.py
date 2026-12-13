# Real-ESRGAN x4 anime_6B upscaler (CPU). usage: python esr.py in.png out.png [scale]
import torch,torch.nn as nn,torch.nn.functional as F,numpy as np,sys
from PIL import Image
class RDB(nn.Module):
    def __init__(s,nf=64,gc=32):
        super().__init__()
        s.conv1=nn.Conv2d(nf,gc,3,1,1);s.conv2=nn.Conv2d(nf+gc,gc,3,1,1);s.conv3=nn.Conv2d(nf+2*gc,gc,3,1,1);s.conv4=nn.Conv2d(nf+3*gc,gc,3,1,1);s.conv5=nn.Conv2d(nf+4*gc,nf,3,1,1);s.l=nn.LeakyReLU(0.2,True)
    def forward(s,x):
        x1=s.l(s.conv1(x));x2=s.l(s.conv2(torch.cat((x,x1),1)));x3=s.l(s.conv3(torch.cat((x,x1,x2),1)));x4=s.l(s.conv4(torch.cat((x,x1,x2,x3),1)));x5=s.conv5(torch.cat((x,x1,x2,x3,x4),1))
        return x5*0.2+x
class RRDB(nn.Module):
    def __init__(s,nf=64):
        super().__init__();s.rdb1=RDB(nf);s.rdb2=RDB(nf);s.rdb3=RDB(nf)
    def forward(s,x): return s.rdb3(s.rdb2(s.rdb1(x)))*0.2+x
class Net(nn.Module):
    def __init__(s,nb=6,nf=64):
        super().__init__()
        s.conv_first=nn.Conv2d(3,nf,3,1,1);s.body=nn.Sequential(*[RRDB(nf) for _ in range(nb)]);s.conv_body=nn.Conv2d(nf,nf,3,1,1)
        s.conv_up1=nn.Conv2d(nf,nf,3,1,1);s.conv_up2=nn.Conv2d(nf,nf,3,1,1);s.conv_hr=nn.Conv2d(nf,nf,3,1,1);s.conv_last=nn.Conv2d(nf,3,3,1,1);s.l=nn.LeakyReLU(0.2,True)
    def forward(s,x):
        f=s.conv_first(x);f=f+s.conv_body(s.body(f))
        f=s.l(s.conv_up1(F.interpolate(f,scale_factor=2,mode='nearest')));f=s.l(s.conv_up2(F.interpolate(f,scale_factor=2,mode='nearest')))
        return s.conv_last(s.l(s.conv_hr(f)))
_net=None
def net():
    global _net
    if _net is None:
        _net=Net();sd=torch.load('/home/user/avatar/esr/anime6b.pth',map_location='cpu');sd=sd.get('params_ema',sd.get('params',sd));_net.load_state_dict(sd);_net.eval()
        torch.set_num_threads(max(1,torch.get_num_threads()))
    return _net
def up(im):
    """RGBA PIL -> 4x RGBA PIL (alpha upscaled with lanczos)."""
    rgb=np.asarray(im.convert('RGB')).astype(np.float32)/255
    with torch.no_grad():
        o=net()(torch.from_numpy(rgb).permute(2,0,1)[None]).clamp(0,1)[0].permute(1,2,0).numpy()
    out=Image.fromarray((o*255+.5).astype(np.uint8))
    if im.mode=='RGBA': out.putalpha(im.getchannel('A').resize(out.size,Image.LANCZOS))
    return out
if __name__=='__main__':
    im=Image.open(sys.argv[1]);o=up(im)
    if len(sys.argv)>3: s=float(sys.argv[3]);o=o.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    o.save(sys.argv[2])
