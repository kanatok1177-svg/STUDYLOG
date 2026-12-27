def sub(p,prs):
    s=open(p).read()
    for a,b in prs:
        n=s.count(a)
        if n!=1: print('!!',p,n,a[:70])
        else: s=s.replace(a,b)
    open(p,'w').write(s)
