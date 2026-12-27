import opt,optA,optB,optC
ART=dict(opt.ART);ART.update(optA.ART);ART.update(optB.ART);ART.update(optC.ART)
assert len(ART)==150
if __name__=='__main__':
    from opth import sheet
    sheet(ART,'preview_optall.png',cols=15,sc=6);print(len(ART))
