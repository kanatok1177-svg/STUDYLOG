import sys
from PIL import Image
n=sys.argv[2:];w=960;ims=[Image.open(f'shots/{x}.jpg').convert('RGB') for x in n];c=2
ims=[i.resize((w,int(i.height*w/i.width))) for i in ims];h=max(i.height for i in ims);r=(len(ims)+c-1)//c
s=Image.new('RGB',(w*c,h*r))
for k,i in enumerate(ims):s.paste(i,((k%c)*w,(k//c)*h))
s.save(f'shots/{sys.argv[1]}.jpg',quality=85)
