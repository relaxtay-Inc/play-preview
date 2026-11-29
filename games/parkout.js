// Park Out (Relaxtay Play): a sliding-cars traffic-jam puzzle on a 6x6 resort parking lot.
// Slide the cars, trucks, golf shuttles and boat trailers along their own lanes and drive the teal Relaxtay car out of the
// exit gate on the right. Every level was generated and checked offline with a breadth-first solver; each stores its
// optimal move count (one move = one slide of one vehicle, any distance) and an optimal solution. Engine on stage._po.
const LEVELS = {
  beginner: [
    ['...........B...AAB......C.....C.....', 2, 'B-1,A1'],
    ['CCC...........AA.B.....B............', 2, 'B-2,A2'],
    ['.BBB.......CAA...C..................', 2, 'C-1,A4'],
    ['.....C.B...C.BAA.C.B................', 2, 'C3,A2'],
    ['...BB...C...AAC.....................', 2, 'C-1,A4'],
    ['...CC.......AAB.....B.....B.........', 2, 'B1,A4'],
    ['.............AAB.....B........CCC...', 2, 'B-2,A3'],
    ['.............AA..C.....C..........BB', 2, 'C-2,A3'],
    ['............AAC..B..C..B..C.........', 3, 'B-2,C1,A4'],
    ['........B..CAAB..C..B...............', 3, 'B2,C-1,A4'],
    ['........C..BAAC..B..................', 3, 'B-1,C-1,A4'],
    ['............AA..CB....CB............', 3, 'B-2,C-2,A4'],
    ['..........C.AA.BC....B..............', 3, 'B-2,C-1,A4'],
    ['.........B..AA.B.C.....C............', 3, 'B-1,C-2,A4'],
    ['.............AAB.C...B.C...B.C......', 3, 'B1,C1,A3'],
    ['.............AAC.B...C.B............', 3, 'B-2,C-2,A3'],
    ['.........BC..AABC.....C..........DD.', 4, 'B-1,D-1,C2,A3'],
    ['...C.....C...AAC..........BBB...DD..', 4, 'B-2,D-1,C3,A3'],
    ['..D.....D...AAD..........CCC.B.....B', 4, 'B-4,C2,D3,A4'],
    ['....C.....C.AA..C...D.BB..D.........', 4, 'D-3,B-2,C3,A4'],
    ['.....C.....C...AAC...BBB..........DD', 4, 'B-1,D-1,C3,A1'],
    ['....D.....DB.AA.DB....CC............', 4, 'B-1,C-2,D3,A3'],
    ['..B.D...B.D.AAB.DC.....C.....C......', 4, 'B3,C1,D3,A4'],
    ['............AABC....BC....B.....DD..', 4, 'C-2,D-2,B1,A4'],
    ['..........C..AA.C...D.C...D.BB......', 5, 'A-1,D-3,B-2,C2,A4'],
    ['....C.....C...AAC...B.....BDD.......', 5, 'A-2,B-3,D-1,C3,A4'],
    ['..........B..AA.B..D..B..D.CCC......', 5, 'A1,D-1,C-2,B2,A2'],
    ['.....E.....EAAC..E..C.DD....BB......', 5, 'B-1,C-2,D-1,E3,A4'],
    ['....C.....C...AAC....BBB...EE.....DD', 5, 'B-2,D-2,E-1,C3,A2'],
    ['....B.....B...AAB...EDD...E....CC...', 5, 'A-2,E-3,D-1,B3,A4'],
    ['...B.....B.DAA.BED....E....CC.......', 5, 'C-2,B3,D-1,E-2,A4'],
    ['..........D...AAD....BD....B.....BCC', 6, 'A-1,B-1,C-3,B1,D2,A3'],
    ['....D.....D...AAD....B.....B.....BCC', 6, 'A-1,B-1,C-3,B1,D3,A3'],
    ['....B.....B...AAB...CDD...C.....C...', 6, 'A-2,C-3,D-3,B3,C3,A4'],
    ['....B.....B...AAB....D.....DCC...D..', 6, 'A-1,D-2,C-3,B3,D2,A3'],
    ['..........EB..AAEB.....B...DCC...D..', 6, 'A-1,D-4,C-1,B2,E-1,A3'],
    ['.....C.....C..AA.C...BBB...DEE...D..', 6, 'A-1,B-3,D-4,E-1,C3,A3'],
    ['......EE...D...AAD...B.D...B.....BCC', 6, 'A-2,B-1,C-3,B1,D2,A3'],
    ['..........DE..AADE...BD....B.....BCC', 7, 'A-1,B-1,C-3,B1,D2,E-1,A3'],
    ['.....B....DB..AADB...E.....E.....ECC', 7, 'A-1,D-1,E-1,C-3,B3,E1,A3'],
    ['....B.E...B.EAA.B...C.....C.....C.DD', 7, 'E-1,A-1,C-1,D-4,B3,C1,A4'],
    ['....D.....D...AAD....CBB...C.....CEE', 7, 'A-1,C-3,B-3,E-3,C3,D3,A3'],
    ['........C...AAC....FC.EE.FBBD.....D.', 7, 'C-1,E-2,D-4,B1,E1,C3,A4'],
    ['....B.....B...AAB..........CDD.FFCEE', 7, 'A-1,C-4,D-2,F-1,E-2,B3,A3'],
    ['.....D....CD..AACD.EEE.....FBB...F..', 7, 'A-1,C-1,E-1,F-4,B-1,D3,A3']
  ],
  easy: [
    ['...FFF....C.AA..CH....CHEDD.GGE..BB.', 8, 'A1,B-1,E-2,D-1,G-2,C2,H1,A3'],
    ['HHHF...GGF..AAB.....BDDD.EEEC..II.C.', 8, 'E-1,F1,G-1,H3,B-2,D-3,F2,A4'],
    ['IIHJJ.BBH...F.AAD.FCCCD..G..E..G..E.', 8, 'D-1,C2,F1,A-2,H3,J-1,D-1,A4'],
    ['...IEE.CFI.J.CFAAJ..DDG.B...GHB....H', 8, 'C-1,D-1,F-1,A-2,I3,E-1,J-1,A3'],
    ['.BBB...JJJIHAADGIH..DG.E..DC.E.FFC..', 8, 'B-1,F-1,D1,H-1,I-1,J-1,G-2,A4'],
    ['....GG.EECIIDAAC..D.BC.FD.BJJF..HH..', 8, 'D1,A-1,E-1,B-3,H-1,J-2,C2,A4'],
    ['BBB.KKEE...I.HAA.IFH...IFJJJDDF.CCGG', 8, 'C-1,E1,F-2,G-1,J-1,D-1,I2,A2'],
    ['..BBB....C...AAC...DDCGGFFEEH.....H.', 9, 'B-2,C-1,D-1,G-2,H-4,E2,G2,C3,A3'],
    ['..IIJ.....JC..AADCBHHHD.B..EFFGGGE..', 9, 'A-1,B-2,C-1,H-1,E-2,F-3,D1,E1,A3'],
    ['..JGKKCCJGB..AAEB.HHHEII....D..FF.D.', 9, 'A-1,E1,G1,J1,K-4,B-1,G-1,J-1,A4'],
    ['KGDDCCKG..FFBAA.J.B.I.J...I.H..EEEH.', 9, 'A1,B1,F-2,G1,K1,D-2,C-2,J-2,A2'],
    ['.BFFHH.BDEEKAAD..K.GG..C.II..C..JJ.C', 9, 'G-1,I-1,D2,A2,B1,F-1,H-1,K-1,A2'],
    ['..KFCCHHKFE...AAEJ.IIIGJBBB.G.DD..G.', 9, 'A-2,F1,J1,K1,C-4,E-1,F-1,K-1,A4'],
    ['...HKK...HEEAA.HIF..DDIF..CCBG..JJBG', 9, 'C-1,D-1,J-1,H3,E-2,K-2,F-2,I-2,A4'],
    ['..........EHBAA.EHBFD.E..FDCCC...GG.', 10, 'A1,B-2,F-3,A-2,D-3,C-2,G-1,E2,H-1,A4'],
    ['.CC.....G..BAAG..BI.GEEEIHH.F..DD.F.', 10, 'B-1,C-1,D-1,G-1,E-2,F-4,E2,H2,G3,A4'],
    ['...GG...JJJC...AACFFFDDCHHHI..BB.IEE', 10, 'A-2,C-1,D1,G-2,J-2,I-4,D-1,E-1,C3,A3'],
    ['....HH...BII.AAB.....BJJ.EEDDG.FFCCG', 10, 'B-1,J-3,G-2,C1,D1,B3,H-1,I-1,G-2,A3'],
    ['JJJ..D.E...DCEAA.DC..FFFHIIBBBH.KKGG', 10, 'F-1,J1,C-2,H-2,I-1,B-1,K-1,G-1,D3,A2'],
    ['KIICCCK.BBEEAA..GH....GH..DDDJFF...J', 10, 'A1,B-1,D-1,E-1,G1,K1,I-1,C-1,H-2,A3'],
    ['..CFKK..CF....BAAE..BIIE..BDDHGGJJ.H', 10, 'J1,B1,A-3,C1,F1,K-4,C-1,E-2,F-1,A4'],
    ['.GHHF..G.DF..AAD....BCCC..B.....BEE.', 11, 'A-1,F1,H1,B-3,C-3,E-3,D3,F3,C3,B3,A4'],
    ['..E.....E.FFAAH...I.H..GIBBBCGIDDDC.', 11, 'C-2,D2,F-1,G-3,B2,H2,E2,F-3,C-2,E-2,A4'],
    ['.II....HHJC..AAJC.DDBJ..E.BGG.E.FFF.', 11, 'A-1,C-1,G1,H-1,I-1,B-3,D1,E-1,F-2,J2,A4'],
    ['..C.DD..C..FAAG..F..G.HHIIBBBEJJ...E', 11, 'D-1,F-1,H-1,E-2,B1,G1,A3,G-1,B-1,E1,A1'],
    ['J..EE.JCCHHBAAD..B..D..B.GIIF..G..F.', 11, 'B2,E-1,F-2,I1,D1,A1,J2,C-1,H-1,F-2,A3'],
    ['..FFB.KK..B.J.AABEJ.CCCED..IGGD..IHH', 11, 'A-1,E-2,F-1,K1,J-1,C-2,I-4,G-2,H-2,B3,A3'],
    ['.HBIII.HB..EAAB..EC....FC.DDDFCGG...', 12, 'B1,G2,I-1,E-1,F-1,D1,B2,A3,B-2,D-1,F1,A1'],
    ['.B.....BCCIIAAH...JJHFE.DGGFE.D.....', 12, 'E-1,F-1,G3,F2,H2,A2,J2,B2,C-2,I-2,E-2,A2'],
    ['JJ..B.E...B.E.AABD..CHHDIIC.FF...GG.', 12, 'C1,D-2,H-3,B1,J3,E-1,A-2,C-4,F-2,G-1,B2,A4'],
    ['J..GGGJII.E..AA.EHCCC.EH.F.KKB.FDDDB', 12, 'A1,G-2,E-1,C2,H-2,I1,F-3,C-1,D-1,K-1,E3,A2'],
    ['..KHDDIIKHEJ.CAAEJ.C..FJ.BB.F....GGG', 12, 'B1,C1,A-2,G-1,H1,J2,K1,D-4,E-1,H-1,K-1,A4'],
    ['.BBKKGCCHHEG..AAEG...IDD.JJIFF......', 12, 'A-1,I1,D-3,I-2,J-1,F-2,E2,G3,H2,K1,I-2,A3'],
    ['.........D...AADBG...DBGFCEEBGFC....', 13, 'B-1,G-1,E2,D2,A1,C-4,A-1,D-2,E-3,B2,D2,G2,A3'],
    ['.JFFDEIJ.GDEIAAG...B.....BCHHH..C...', 13, 'D1,E1,F2,G-1,I-1,A-1,C-4,A2,B-1,H-2,D2,E2,A2'],
    ['HHHJJFGGGCIFAA.CI.B.DDEEB.....B.....', 13, 'A1,D-1,C3,E-1,F3,G1,J1,H1,B-3,D-1,E-1,I2,A3'],
    ['BBB..CD...GCD.AAGC..EHG...EHJJ.II.FF', 13, 'B1,D-1,A-2,E-1,H-1,I-1,F-2,J-4,C3,E1,G2,H1,A4'],
    ['FFF.I...BBI.AAH....CHEEEKCHGGDKCJJJD', 13, 'B-2,I1,F3,H-2,E-1,D-3,E1,J1,H3,F-2,D-1,I-1,A4'],
    ['..FDDDG.FKK.GAACJB...CJBE..I.BE..IHH', 13, 'G-1,A-1,F3,A1,G1,D-3,J1,K-2,C-2,I-1,H-1,B1,A3'],
    ['.FF...H..C..HAAC.B...C.B.EDD.B.E.GG.', 14, 'B-1,D2,E-1,F1,G-2,C2,A1,E-3,A-1,C-2,D-3,B2,C2,A3'],
    ['....GBHCCCGBH.EAABIIED....EDFF......', 14, 'E1,H-1,A-3,D-1,F-1,B3,G2,C2,E-2,F-3,D1,E2,G1,A4'],
    ['HIIB.CHG.B.C.GAA.C......F..DEEF..D..', 14, 'C1,G2,A-1,B1,I3,B-1,A1,G-3,A-1,D-2,E-3,C2,D1,A3'],
    ['.CD....CDEE.AADB.....B..HGGGI.H.FFI.', 14, 'E1,B-2,I-2,F1,G2,D3,A2,C3,A-1,B2,E-3,B-2,I-2,A3'],
    ['BDEEFFBDCC..AAG.....G.II.HHHJ.....J.', 14, 'C1,G-1,I-4,J-2,H2,G2,A2,B1,C-1,D1,E-2,F-2,J-2,A2'],
    ['..E.II..EKBBAAEKCFH..JCFH..JD.H.GGD.', 14, 'E2,F1,G-1,I-3,J1,K1,B-3,C-2,D-1,K-2,J-1,G2,E1,A4']
  ],
  medium: [
    ['..F.....F.B.AAG.B.CCG.E.I.HHE.I.DD..', 15, 'B-1,D1,E-1,H1,G2,A1,C1,I-4,A-1,C-1,G-2,H-3,E1,G1,A4'],
    ['DDF.HHJ.FKIEJAAKIEJBBB.G.....G.CC...', 15, 'C-1,G1,I3,B2,K-1,A2,F4,A-2,D1,J-1,B-3,K3,H-1,E-1,A3'],
    ['IB.D..IB.DGJKBAAGJKHHHG.K.EFF.CCE...', 15, 'G-1,H2,E-1,C2,B3,J-1,K1,A-2,E-3,A2,B-3,F-1,H-2,G3,A2'],
    ['I.HHGGI.B..FAAB..F.CEEEJ.CDDLJKK..L.', 15, 'J1,K2,C1,E-1,L-3,D1,E2,B2,A1,I1,H-2,G-2,F-1,L-1,A3'],
    ['.CGG...CHI..AAHI...LHIDDJLKKFBJ.EEFB', 15, 'G2,H-1,I-1,D-2,B-3,F-3,D2,E2,K2,H3,I3,G-2,B-1,F-1,A4'],
    ['GKBBF.GK..FLAAHIDL..HID...E..CJJE..C', 15, 'D1,F1,B1,H-2,I1,A2,G3,K3,A-2,H1,B-3,F-1,H-1,L-1,A4'],
    ['.HB.II.HBGGKAAF..KDDFC.LEJJC.LE....L', 15, 'C-1,I-1,J2,F2,A1,D1,E-4,A-1,D-1,F-2,J-3,C1,F1,K-1,A4'],
    ['D.LLBBDGGKKKAAF.C...F.CH.JIIIH.J.EEE', 15, 'H-1,I1,F1,A1,D3,A-1,G-1,L-2,F-3,A2,J-2,I-2,C1,H1,A2'],
    ['CCGGID.BH.ID.BHAADKK.E.....EFF...JJ.', 16, 'D1,H2,A-1,I1,G2,C2,B-1,A-2,E-1,H-1,F-4,D2,E1,H1,I2,A4'],
    ['IBEFFLIBEJ.LAADJ....DGGGHHH...CCKK..', 16, 'H3,D1,L1,F1,J-1,A2,B3,I3,A-2,E1,J1,F-4,E-1,J-1,L-1,A4'],
    ['..FFD..CCIDK.AAIDK..JGEE..JGBB.LLHH.', 16, 'A-1,C-1,F-2,H1,G1,I-1,J-3,E-3,G-2,B-3,G1,K-1,L-1,H-2,D3,A4'],
    ['KKB..FLLB..F.IAA.FDI.E..DHHEGGD.JJCC', 16, 'A1,B2,F1,J-1,C-1,K4,L3,B-2,I-2,A-2,E-1,G-1,F2,L1,E-2,A3'],
    ['.HCC..BHGG.JBAAE.JBIIE.L..DKKLFFD...', 16, 'B-1,C1,G1,I-1,J-1,L-1,K1,E1,A2,D-4,A-2,E-1,K-3,E1,L1,A3'],
    ['...IIC.KK.EC..AAEH.GGGEHFFDBJJ..DBLL', 16, 'A-2,G-1,I-3,B-4,E-1,J-1,K-1,L-1,H2,G3,D-4,G-2,J-1,L-1,E3,A4'],
    ['..EFFFCCEBHHGAAB..GI.BKK.IDD.JLL...J', 16, 'D1,G1,A-1,L3,E4,F-3,B-1,I1,K-3,J-2,D1,L1,B3,H-1,J-2,A4'],
    ['....H...EDH.AAEDH.GGJCCB.FJ..B.FII.B', 17, 'B-3,C1,D-1,E-1,A2,I1,J1,G2,F-3,G-2,J-1,I-3,J1,C-2,B3,H3,A2'],
    ['EE.I.D...I.D.AAGH....GH.BFCCH.BFJJJ.', 17, 'D1,H-1,C2,G1,I1,E4,I-1,A1,F-4,A-1,G-1,C-3,D2,G1,J-1,H2,A3'],
    ['..CCC...FGG.AAFH..KIFHBBKIJJD.EE..D.', 17, 'C1,E2,F-1,G1,H-1,I1,K1,B-4,D-2,E1,J2,F3,C-2,H2,G-2,D-2,A4'],
    ['CC...E.KIIIE.KDAABHHD..B..DJGG.FFJ..', 17, 'C2,F-1,D1,K-1,A-3,J-2,G-1,B2,E2,I1,D-2,G-3,D2,I-1,E-2,J1,A4'],
    ['JH.EEFJHLC.FAALCGI....GI..BD..KKBD..', 17, 'G1,I1,F1,E1,C-1,L-1,A2,H3,J3,A-2,C1,L1,E-4,C-1,F-1,L-1,A4'],
    ['G..L..G.BLK.AABIKJEE.I.JDFHH.JDFCC..', 17, 'B-1,C2,J-1,H2,I2,A2,E2,F-4,A-1,E-1,I-2,C-1,H-3,I1,J2,K-1,A3'],
    ['HHH..KBBBGLKAACGL.F.C...FIIEE...DDJJ', 17, 'E1,G2,K2,H3,L1,B3,C-2,A1,F-3,A-1,I-1,C3,B-2,H-2,K-2,L-2,A4'],
    ['II....FFFKK.AAD..B..DJCBEGGJCBE...HH', 18, 'C-1,H-1,B1,I1,J-1,G2,D1,A1,K1,F1,E-4,A-1,D-1,G-3,C1,D1,J1,A4'],
    ['.DDDKKEEEHHB..AA.B.F.JJBGF.LCCGIIL..', 18, 'A-1,D-1,K-1,B-1,J1,L-1,I3,F1,L1,J-3,L-2,C-1,I-1,B3,H1,K1,L-2,A3'],
    ['.BGGHH.BLFDDAALF.JE....JEII..JEKKCCC', 18, 'F1,D-1,J-1,I3,F1,L2,A2,B3,A-1,D-2,E-1,G-1,F-3,I-1,K-1,C-1,J2,A3'],
    ['G.FF..G.BBCDAAK.CD..KLIHEEELIH....JJ', 18, 'C-1,D-1,H-1,I-1,L-1,E3,K1,A1,G3,A-1,B-2,F-2,K-3,E-2,H1,I1,L-2,A4'],
    ['.CFKKHDCFEIHDAAEILD....L..GB..JJGB..', 18, 'G-1,I2,J1,D2,L1,H1,K1,E-1,A1,C3,A-2,E1,F1,K-4,E-1,F-1,H-1,A4'],
    ['...GCC..JG.K..JAAKHHBBBKIDDDEEILLFFF', 18, 'J-1,A-2,G1,C-1,K-1,B1,H1,I-3,D-1,E-1,H-1,B-1,L-1,F-1,K3,C1,G-1,A3'],
    ['.ILLFE.IBBFEAAJK....JK.CH.JD.CHGGD..', 18, 'C1,E2,F3,B2,H-1,G-1,J1,L2,K-2,A2,I3,A-1,K2,B-3,L-3,E-2,K-2,A3'],
    ['GGF.D.B.FHD.BAAHDJ...H.J.I.EEC.I...C', 19, 'B2,A-1,D1,F1,G3,F-1,J-2,C-2,E1,H2,A2,I-4,A-1,H-2,E-3,C1,D2,H2,A3'],
    ['EEEGGID.HH.ID.FAAC..FJ.C..FJBB......', 19, 'D1,F1,A-2,H-2,J-1,B-1,C1,I1,G1,J-2,A2,F-2,B-3,F2,A-2,J3,G-1,I-1,A3'],
    ['C.BBBGCKK..GAAHI...FHIEE.FDDJ.....J.', 19, 'F1,G1,B1,K2,H-2,A1,C4,A-1,H2,B-3,G-1,K-3,H-1,I-2,E-4,J-4,D1,H2,A4'],
    ['.EEED..IIID.KGAADFKG...F.GC.JJBBCHH.', 19, 'C-1,H1,B2,G1,K-2,A-2,C-1,J-2,D2,E2,F1,I2,C-2,A2,G-1,B-2,H-2,D1,A2'],
    ['..B.EE..BIGGAABIC..DLLCF.DKKKFHHJJ..', 19, 'F-1,J2,H2,D1,K1,L-2,B2,E-4,I1,G-4,B-2,C-2,F-2,I-2,L3,D-1,H-2,B3,A4'],
    ['BCCDDFBLLIIFAAHG.F..HGEE..HJJ....KK.', 19, 'H1,A1,B3,A-1,C-1,L-1,H-3,J-2,K-3,G2,E-3,F3,D1,I1,G-4,E2,J2,H3,A4'],
    ['EEEGGDJJ.I.DLAAIFKL.C.FKH.C.F.H.CBB.', 19, 'I2,J1,K1,D1,G1,E1,L-2,A-1,C-1,H-1,B-3,C1,A1,F1,L1,E-1,G-1,D-1,A3'],
    ['.E.BBB.E.FG.AA.FGI.DDDGI..H.....HCC.', 20, 'C1,D-1,F3,A2,E1,B-2,G-1,I-1,D3,E3,A-2,H-3,D-3,F-1,C-2,G3,B2,H-1,I2,A4'],
    ['H.J.DDH.J.GBAAC.GB..CEEBIIIF.....F..', 20, 'D-1,B-1,E1,F-2,I3,C1,A1,H3,A-1,J1,D-3,F-2,E-1,G-1,J-1,A3,C-1,I-1,B3,A1'],
    ['EED..J..D..J.GAAIJLG.HI.LBBHCC.KKKFF', 20, 'I-2,A1,D1,E2,G-2,J1,K-1,F-1,L-3,B-1,D2,A-3,I1,E2,D-3,H-3,C-2,I2,J2,A4'],
    ['CC.II...FDJJAAFD.GBHF..GBHEEKG....K.', 21, 'D1,I1,C2,J-1,G-1,K-2,E2,D1,F2,A2,B-3,H-3,A-2,D-1,F-2,E-4,D1,F2,G2,K1,A4'],
    ['.HHII.JJJGGK.AAD.K.FFDEE..LCCC..LBBB', 21, 'A-1,F-1,I1,L-2,B-3,C-3,D2,E-1,K3,E1,G1,D-4,E-1,K-2,C3,L1,A3,L-1,C-1,K1,A1'],
    ['.IIILL.J.GGB.JAAEBKK.FEBC..FHHCDDD..', 21, 'G-1,E-1,I-1,K1,C-1,D-1,F1,L-1,B-1,K3,J2,A-1,G-1,F-3,H-2,K-2,B3,E2,L1,F-1,A3'],
    ['....CC..F.HHAAF...EDFBB.EDGGIJLLKKIJ', 21, 'C-4,F-1,B-1,I-2,G1,J-1,K2,L2,D1,E1,B-2,F2,H-4,F-2,I-2,B3,D-1,E-1,L-2,F3,A4'],
    ['JJ..B..FFFB.HEAAG.HEC.G...CDD....II.', 23, 'E1,H1,A-2,C-1,D-1,I-1,G2,B2,F2,J3,C-2,A2,E-3,H-3,A-2,D-2,C3,A2,E2,F-2,J-1,B-2,A2'],
    ['FFB.H...B.H.AAE.H...EKKGCJJD.GCIIDLL', 23, 'C-1,G-3,I-1,K1,D-3,J2,E2,B1,K-2,H1,F3,B-1,A1,C-3,A-1,K-2,E-2,J-3,D2,E1,L-2,H2,A4']
  ],
  hard: [
    ['HHDF..C.DF..CAAB.IGGGB.IKE.JJIKE....', 25, 'I-2,J1,B2,A2,G3,D3,A-2,F1,H3,C-1,A-1,D-3,G-1,I1,H1,F-1,A2,E-4,A-1,G-2,B-2,J-3,B1,I2,A3'],
    ['.DBBBFJDGGHFJAA.HLJIIIHL..E.CCKKE...', 25, 'A1,C-1,D1,B-1,H-1,L2,F1,I2,E-1,K2,D3,J2,A-2,G-2,E-2,C-1,I-2,H3,B2,E-1,A3,E1,B-1,F-1,A1'],
    ['.EK.GG.EK.LH.EAALHDFFBBHD.I.CCJJI...', 25, 'C-1,D-2,F-1,G-1,H-1,B1,I-1,J3,I1,F2,D2,E3,A-2,K1,G-3,K-1,L-1,A3,K1,G2,E-3,F-1,B-1,H3,A1'],
    ['L..IJJLE.IBKLEAABKGGF.BK..F.DD.HHCC.', 25, 'H-1,F1,G2,E2,A-1,I1,J-2,B-1,G1,F-1,H1,L3,A-1,J-2,F-3,A1,D-2,G-1,I-1,K2,L-1,H-1,C-1,B3,A3'],
    ['..KKGG..CHH.AACM..B.CMJJB.EEFLIIDDFL', 25, 'H1,K-2,C-1,M-1,J-2,F-2,L-2,D2,E2,I1,B1,J-2,C2,M3,H-4,C-2,F-1,J3,B-1,I-1,C3,G-2,F-1,L-2,A4'],
    ['DFFLL.D.MIGGAAMI.H.KCCJH.KEEJ.BB..J.', 25, 'B2,H1,K1,C-2,I1,L1,M1,G-2,J-2,B1,E1,M2,A1,C1,D4,A-1,C-1,F-1,G-2,I-2,M-4,B-1,E-1,J2,A4'],
    ['..III...EEJ.AADCJ..FDCGG.FKBBH..K..H', 26, 'E-2,C-1,D-1,F1,G-4,D1,H-2,B1,C3,I1,J1,E3,D-2,A2,G2,F-4,A-2,G-2,C-2,K-2,B-4,C1,H1,J1,K1,A4'],
    ['H.....HJJLG.AABLGCKKB..CDDDIIFEEE..F', 26, 'C-2,E1,F-2,G1,I1,D1,L1,J2,B-2,A1,K1,H4,A-1,K-1,B2,J-3,B-2,A1,G-2,K1,H-2,D-1,I-1,F1,L-2,A3'],
    ['JBBII.J.DFFGAADC.G.L.CHH.LEEK..MM.K.', 26, 'D1,F-2,C-1,H-1,G3,H1,C1,F3,C-1,D-1,M1,L1,H-4,G-2,K-2,E2,C2,D2,A1,F-2,G-2,J1,B-1,I-1,K-2,A3'],
    ['..GFFFI.GKKDIAAC.DMJ.CBBMJEEL.HH..L.', 26, 'H2,I-1,A-1,G2,F-2,J1,K-2,C-1,B-1,D3,B1,C1,K3,C-1,G-1,M1,B-4,C1,G1,K-2,D-4,L-4,E2,C1,G1,A4'],
    ['.FGGC.KFIIC.KAAHC.B.MHEEB.MDDJ...LLJ', 26, 'B1,K-1,A-1,L-2,M-1,D-2,H2,E-1,J-4,E1,H-2,D3,L3,H2,M2,E-4,H-2,M-2,D-3,H1,L-2,C3,G1,I1,M-2,A4'],
    ['..HBBBJ.HI.FJAAIKF...IKCGEDDKCGE....', 27, 'J-1,A-1,H1,B-1,F-1,C-1,K-1,D2,H2,I2,A2,E-4,A-2,H-1,I-2,D-3,C1,F1,B1,H-2,I2,K2,A3,H1,B-1,F-1,A1'],
    ['.D.EEEBD.CG.BAACGIF.LLGIF.KHHIJJK...', 27, 'B-1,I-1,H1,L-1,C3,A1,D1,E-2,G-1,L2,D2,A-2,K-3,L-1,G1,E2,K-1,A2,D-3,A-1,L-1,C-2,H-3,C1,G2,I2,A3'],
    ['.JJLKKFGGL.IF.CAAIF.C..D..HBBDEEH...', 27, 'D1,F1,G-1,I1,J-1,C-2,H-1,E3,F1,A-3,H1,C2,L2,G4,C-2,L-2,A3,F-2,H-2,B-3,H1,A-2,L3,G-1,K-1,I-2,A3'],
    ['.JJJE...CCE.AAMH..I.MHKKIDDBBFGGLL.F', 27, 'C-2,H-1,L1,G1,I1,M-1,K-4,E2,F-2,B1,H2,J2,M1,C3,M-2,A1,K1,I-4,A-1,D-1,K-1,M3,C-1,J-2,E-2,F-2,A4'],
    ['E..GJJED.G..KD.AAMKDIICMLLB.CF..BHHF', 27, 'A-1,C-2,I1,B-1,H-3,B1,I-1,C3,A1,I1,B-4,A-1,H2,I-1,C-3,I1,L3,D2,K1,A-2,B3,G1,J-3,C-1,G-1,M-2,A4'],
    ['.DBBEE.DF...AAF..KCCFJ.KGIIJ.KGHHH..', 28, 'H2,J-1,K-1,I3,F2,J1,A3,D1,B-2,F-3,C1,G-3,C-1,F3,B2,D-1,G-1,A-3,F-2,J-1,I-4,F2,J1,A3,F-1,H-1,K2,A1'],
    ['LBB.HJLCCCHJAAIE.D..IE.D...EFF..GGKK', 28, 'G-1,I1,A1,K-1,L3,A-1,C-1,E-1,I-1,F-3,D2,E1,H3,B2,J2,C3,I-2,A1,L-3,A-1,F-1,I3,C-1,J-2,D-1,K1,E1,A4'],
    ['..EII..LE.CCHLAAK.H.JJKGBBB.DGFF..D.', 28, 'H-2,J-2,L-1,A-2,E2,C-2,G-3,I-1,K-2,D-2,B3,F3,E2,A2,J2,H4,L4,A-2,C-2,I-2,J-2,E-4,A2,J2,L-2,B-2,D1,A2'],
    ['GGCLF.J.CLF.JAAHF.DDEH.I.KEBBI.KMM.I', 28, 'F1,I-2,B1,M2,E1,H2,D2,J2,A-1,C1,L1,G4,C-1,L-1,A2,J-3,K-4,A-2,D-2,E-2,H-2,B-4,E1,H1,M-2,F2,I2,A4'],
    ['.CHHEB.C.LEB.AALEJGGID.JF.ID..FKKMM.', 28, 'A-1,E1,J1,B1,H2,I-3,L-1,A2,M1,D1,G2,C3,A-2,F-1,I1,K-1,L1,H-4,B-1,I-1,L-1,A2,C-2,G-1,D-1,M-2,E2,A2'],
    ['..KCCCEEK.J.AAH.J.F.HBDDFIIB.G...B.G', 29, 'B-2,F1,I2,H2,K1,C-3,B-1,D-4,G-2,I1,B2,C3,J1,K1,E4,B-1,K-2,A1,D1,F-4,A-1,D-1,H-2,I-4,B2,G1,H1,J1,A4'],
    ['..EDDIK.EL.IKAALFJBHHHFJB..GCC...GMM', 29, 'B1,H-1,K-1,A-1,E1,D-2,L-1,G-2,C-3,M-3,F2,G2,J2,H3,I1,L1,D3,E-1,L-1,A3,B-2,C-1,E3,A-2,L1,D-3,I-1,L-1,A3'],
    ['ML.CFFML.C.EGL.AAEGDDDBIJJK.BI..K.HH', 29, 'A-1,B-2,H-1,I1,D2,K-1,H-3,K1,D-2,B3,A1,D2,K-4,A-1,D-2,B-3,D2,H2,J3,G1,L3,A-2,C1,K3,F-3,B-1,C-1,E-1,A4'],
    ['KGGGEBK.F.EBAAFC.B.HHC.....IJJ...IDD', 30, 'B1,E1,G2,F-1,A1,K3,A-1,F1,G-3,C-2,I-2,D-1,J-3,B2,E2,I1,C1,G3,F-1,A1,K-3,A-1,H-1,J-1,F3,A1,K1,G-3,C-1,A3'],
    ['.EHHJJ.E...B.EAAFBIIGDFB..GDCC.KKLL.', 30, 'F-1,K-1,G1,L1,D1,I2,E1,H-2,J-1,B-1,I2,D-1,G-1,K2,E2,A-2,D-2,G-3,C-2,I-2,B1,F2,J1,D-1,A2,E-1,K-1,L-1,B2,A2'],
    ['IIIKKH..BLLHAABG..E..GFFE.CCJMDDD.JM', 30, 'B1,H1,K1,I1,L-3,B-1,G-1,F-2,J-3,C1,F1,B2,A1,L1,E-3,A-1,B-1,C-3,M-1,D3,B2,A1,E1,F-2,G2,I-1,J2,K-1,H-1,A3'],
    ['EEE..F.CCJBFAALJBHM.LGGHM.IIKKDD....', 30, 'C-1,D1,I-1,K-1,H1,F1,E3,L-1,M1,G-3,B1,J1,L1,C3,L-2,A1,G1,M-4,A-1,G-1,I-1,L3,A1,C-2,M1,E-3,B-2,F-1,J-2,A3'],
    ['..BDDDG.BEKKGAAE..LFJJCMLFIICMHH..C.', 30, 'C-1,G-1,A-1,H4,F1,L1,J-2,B2,E1,K-2,C-1,M-1,I2,B2,E2,A2,J2,F-4,A-2,J-2,B-2,E-2,H-2,I-3,C2,E1,K1,B-2,M1,A4'],
    ['...G....HGEEAAHGJFCC..JFKIIIBDK...BD', 32, 'C1,H-1,A1,K-4,A-1,C-1,H2,I-1,G2,E-3,F-2,D-2,G-1,J-2,B-2,I3,H2,A1,C1,K4,A-1,C-1,E-1,H-4,A1,C1,K-2,I-3,B1,D1,G2,A3'],
    ['CCCI..J..I..JAABD.GGEBDK..ELLK.FFHHK', 32, 'D-1,F-1,E1,K-2,H1,L1,B2,G3,J2,A-1,E-3,G-2,B-2,H-1,L-3,B1,D2,I1,C3,E-1,A1,J-3,A-1,G-1,K2,L-1,E3,A1,J1,C-3,I-1,A3'],
    ['...GFFID.G..IDAALKIDCCLKEEB.LMHHBJJM', 32, 'D-1,I-1,C-2,B-1,J-1,K-1,L1,A1,B-3,A-1,C2,E2,L-1,M-1,J2,H2,D3,I3,A-2,B1,G1,F-4,B-1,G-1,A2,D-1,I-1,H-2,J-2,K-1,L1,A2'],
    ['...CDD..JCGHAAJIGHE..IKKE.FFFL..BB.L', 33, 'B-1,J-1,A1,E-3,A-1,F-2,I2,C1,J1,D-3,C-1,G-1,H-1,K-4,I-2,B2,L-2,F3,J3,A1,K1,E4,A-1,D-1,K-1,J-4,A1,K1,E-2,F-3,I1,L1,A3'],
    ['IID...E.DGG.EAABF....BF.JJJBC..HHHC.', 34, 'G1,B-1,H-1,J1,E2,A-1,D1,I3,D-1,A1,E-3,A-1,D2,I-1,J-1,B1,G-3,B-1,F-2,C-2,J3,D1,A1,E3,A-1,G-1,I-2,D-3,A1,E-1,J-3,B2,C1,A3'],
    ['MBB.KCM.J.KCLFJAAILFJGGI...EHHDDDE..', 34, 'F-1,L1,M1,B-1,J-1,G-2,E-1,D3,L1,G-1,J3,B2,F-1,M-1,A-3,E-1,H-1,I1,C1,K1,B2,E-2,J-3,G3,J3,A2,F3,A-1,E1,B-3,C-1,E-1,K-1,A3'],
    ['DDDJMK...JMKAA.IGEFLLIGEF.HCCEBBH...', 34, 'A1,E1,F-2,K1,L-1,H-1,B3,H1,L1,F3,A-1,L-1,H-2,B-2,C-2,G2,I2,J1,M1,D3,H-2,A1,L3,F-4,A-1,C-1,H3,A1,F1,D-3,J-1,K-1,M-1,A3'],
    ['J.CCCLJ.II.LAA.KGLFF.KG...BDEEHHBD..', 35, 'A1,B-1,I-1,J1,C-2,K-2,D-2,H3,B1,F1,J3,A-1,F-1,B-2,E-3,G1,H-2,D2,K2,L3,C3,I3,B-2,A1,F1,J-4,A-1,E-1,F-1,B3,A1,J1,C-3,K-2,A3'],
    ['FFF.ID.JJ.IDAA..HK.GCCHK.GEBBKLLE...', 35, 'A2,J1,G-2,C-2,E-1,K1,D1,L3,E1,C2,G3,A-2,C-2,E-2,B-1,L-1,H2,I2,F3,J1,E-2,A2,C2,G-4,A-2,B-2,C-2,E3,A2,G1,F-2,D-1,J-1,I-2,A2'],
    ['LLL.D..GG.D..AA.KHJBCCKHJBFEE.IIF...', 35, 'A1,G1,B-2,H1,L1,J-3,C-2,F-1,I3,F1,C2,B3,A-2,C-2,F-2,E-1,I-1,K2,D2,G1,L2,F-2,A2,C2,B-4,A-2,C-2,E-2,F3,A2,B1,G-1,L-2,D-2,A2'],
    ['...B....GBCCAAGK.JDD.KFJIEEEFHI.LLFH', 36, 'D1,G-1,A1,I-4,A-1,D-1,E-1,G2,L-1,K2,B2,C-3,B-2,F-2,J-2,H-2,K-2,E3,L2,G2,A1,D1,I4,A-1,C-1,D-1,G-4,A1,D1,I-2,E-3,H1,K1,L-1,F2,A3'],
    ['.MMMKKBBCC.HAAL..HE.LIIDE.JJFDGGG.FD', 36, 'C1,G1,E1,L-1,I-3,F-2,J1,M-1,K-1,H-1,D-1,G2,L3,A1,B1,I1,E-3,I-1,L-1,G-1,D1,H1,K1,M1,E-1,A-1,L-1,J-3,F1,L1,A1,E1,M-1,K-1,H-1,A3'],
    ['M.FFFJM.LGCJAALGCK.BBECK...EII.HHDD.', 36, 'D1,E1,F-1,C-1,B2,H-1,L2,A1,M3,A-1,F-1,G-1,L-2,B-2,E-2,D-2,I-3,C3,E1,G1,K1,J1,F3,L-1,A1,M-3,A-1,B-1,I-1,L3,A1,M1,F-3,G-1,J-1,A3'],
    ['LLLHH.BBDDDIJAAE.IJ..EKK..CFFMGGC..M', 37, 'C-1,G1,H1,J2,A-1,C-1,F-2,E2,K-1,I1,D1,C-1,K-3,E-2,F2,G2,C3,A1,B1,K1,L1,J-4,A-1,K-1,C-2,F-3,C2,A1,E1,K1,J2,B-1,D-1,L-1,H-1,I-2,A3'],
    ['JJ.K.GMH.KCGMHAAC.EFFLC.E.DL.BE.DIIB', 41, 'B-1,C-1,G1,I1,J1,L1,F2,H2,M-1,A-2,D-3,F-1,C1,K1,J3,D-1,K-1,A2,H-2,F-1,L-1,I-3,L1,F1,H2,A-2,D1,K1,J-3,C-1,F1,D2,A1,E-1,G-1,I-1,D1,F-1,C3,K-1,A3'],
    ['L.FF..LHHHK.AAIDKJGGIDKJ...CEE.BBC..', 44, 'B-1,F-1,I2,A1,G1,J-1,K-1,L2,H-1,D-2,G3,C-1,I-1,B4,C1,I1,L2,A-1,G-4,C-2,I-2,B-3,E-3,C2,D2,J2,K3,F3,H3,I-2,A1,G1,L-4,A-1,B-1,E-1,G-1,I4,A1,G1,L2,H-3,D-2,A3']
  ],
  daily: [
    ['.I..HH.IEEDJGAA.DJGCCCDJG.F.KKBBF...', 18, 'A1,H-2,D-1,J-1,C2,F-1,B2,G1,I4,A-2,E-2,H-2,F-3,C-2,K-2,D3,J3,A4'],
    ['CHH.KGC.I.KGAAI..B.FDDDB.F.EEB.FLLJJ', 12, 'E-1,K1,H2,I-1,A2,F-3,D-1,K2,L-1,J-1,B1,A2'],
    ['E..J..EC.JKKECAAHD.C..HDGGI.HF..IBBF', 16, 'I-1,B-1,H1,A1,I-3,G2,C2,E3,A-3,I2,J2,K-4,D-2,I-2,J-2,A4'],
    ['GGKKD.I.EED.I.AAD.I.LHHCJ.LB.CJFFB.C', 18, 'C-3,H1,B-1,F3,B1,L1,H-2,D1,K1,G1,I-1,H-2,B-1,L-1,F-2,C3,D2,A2'],
    ['C.EEIIC...HFC.AAHFBBD.HF..D.GG..JJ..', 18, 'J1,D1,B1,C3,A-2,E-2,I-2,H-1,B2,D-3,B-1,G-2,F2,J-1,H3,I1,D-1,A4'],
    ['.BB...F...CEFAA.CE.HH.C..IDJJJ.ID.GG', 13, 'A1,B2,E-1,F-1,H1,I-4,A-2,H-2,D-4,G-2,J-2,C2,A4'],
    ['...BBK..JJHKAA.CHKII.CLLGEEFFFG...DD', 13, 'A1,B-2,D-1,H-1,I1,G-2,E-1,F-1,J-1,C-2,L-1,K3,A3'],
    ['.C..I..CJJIDAAFH.D..FHBD...GB.EE.G..', 14, 'B1,D2,F1,I2,J2,H-2,A2,C3,A-1,H2,J-3,H-2,I-2,A3'],
    ['..DKCC..DKF...AAFB.EE.FB.JJIIG.HHLLG', 13, 'A-2,D1,H-1,J-1,I-1,K1,C-4,B-2,D-1,K-1,L-1,F2,A4'],
    ['E.CCIIE.G.HHAAG..K..FFFK.DD..K..JJBB', 12, 'C-1,D-1,H-1,I-1,J-2,B-1,K-2,F1,G3,F-1,K3,A4'],
    ['...JBB.L.J.E.LAAGEKKDDGC.III.C..FFHH', 12, 'F-2,H-2,C1,G2,D2,I-1,L-1,A-1,J3,B-1,E-1,A3'],
    ['I..GFFI..GDK..AADKJJBBD....EHH...ECC', 14, 'A-1,G1,F-3,D-1,B2,G-1,E-2,C-3,H-3,E2,B-2,D3,K-1,A3'],
    ['CEIIF.CE..F.AABGD...BGD...BJ..HHHJ..', 15, 'D1,F1,I2,G-2,J-1,H3,B1,A2,E3,A-1,G1,I-3,F-1,G-1,A3'],
    ['...H.....HG..AAFG.EEBFG..DBCC..DBII.', 20, 'A-1,B-3,C1,G-1,I1,F2,E3,B3,A2,D-4,A-2,B-3,E-3,F-2,C-4,F1,I-4,B3,G3,A4'],
    ['.HGGKK.HE.IIAAE.D..CE.D..CFFFJ..BB.J', 12, 'B-2,J-2,F1,E2,A2,H1,G-2,I-2,K-2,D-2,J-2,A2'],
    ['....GG.DDDFBAACHFB..CHLL.EEE.IJJKK.I', 14, 'D-1,G-3,B-1,F-1,H-2,L-1,I-2,E2,C1,A3,C-1,E-1,I1,A1'],
    ['B.FCCHB.F..H..DAAH..DEGG...E.....EII', 13, 'B1,D1,F1,C-3,F-1,A-2,E-3,I-4,D1,G-3,E3,H3,A3'],
    ['JJCCCHBB..EHAA..EHL.IIE.L.KGDDFFKG..', 16, 'A1,B1,H1,C1,J1,L-3,A-1,I-2,G-2,K-2,D-4,E2,G1,H2,K1,A4'],
    ['DE.I..DE.ICC.EAAHG..K.HGJJK.HF..BBBF', 22, 'B-1,H1,A1,K-3,A-1,H-1,B1,J2,D3,E3,A-2,I2,K2,C-4,G-2,I-2,K-2,A2,E-1,B-1,H1,A2'],
    ['DL..KKDLF...AAF...B.FEGGBCCEJHIII.JH', 14, 'E-2,F-1,G-2,H-3,J-3,C3,G2,E2,I3,F3,K-2,H-1,J-1,A4'],
    ['.BB..G.DD.IG.HAAIJ.H..IJ..FEEE..FCC.', 12, 'B-1,D-1,H1,A-2,F-4,A2,C-1,H-1,E-2,I2,J1,A2'],
    ['BHHHD.BCIID..CAADE..JJ.E...GKK...GFF', 12, 'B1,C3,A-1,E-2,H-1,I-1,J-1,G-4,F-2,K-2,D3,A3'],
    ['......FF.CC.JAAK..J.BKGGIIBK.EHHHDDE', 19, 'C1,F1,J-2,A-1,B-1,K-2,I3,B1,A1,J3,A-1,F-1,B-3,G-3,E-1,D1,I-2,K3,A4'],
    ['BEEEC.B.JJCDB.AACD.KHFGG.KHF.I...F.I', 12, 'A-1,B1,D-1,E-1,H1,J-1,F-3,K1,G-3,C3,F3,A3'],
    ['J.CDDHJ.CGGHJAAI.BEFFI.BE..K.....K..', 16, 'B2,E1,F-1,H2,D1,G1,I-2,A2,C3,A-2,I2,D-3,G-3,H-2,I-2,A3'],
    ['.JGGEE.JIHHFAAI..FBBBC..D..C..D..KKK', 16, 'K-1,F3,H1,C-2,B3,I2,A1,D-4,A-1,I-2,B-3,K-2,C3,B3,I2,A4'],
    ['.KKGJJ..DGLL..DAAI..EFFI..EHHB..CC.B', 13, 'C-2,K-1,D-1,A-3,E-1,H-3,E2,F-2,G3,J-1,L-1,I-2,A4'],
    ['..H.DDKKH.BGJ.AABGJ.EFFCIIE..CLLL..C', 18, 'D-1,G-1,C-1,L3,E1,F-1,B2,A1,H1,D-3,H-1,A-1,B-3,F1,E-1,L-1,C1,A2'],
    ['.G.II..GDFFFAAD...B.D.CEBJJHCE...H..', 13, 'C-1,E-1,H-2,I-1,J3,D2,H1,A2,G2,F-2,C-2,E-2,A2'],
    ['B.LGGDB.L..DBCAAIJ.C.HIJFF.HE.KK..E.', 20, 'C-2,A-1,J1,D1,G1,H-3,A1,F2,C3,K1,B3,A-2,H1,L1,G-4,D-1,H-1,I-2,L-1,A4'],
    ['E.....E..D..JAAD..J.HD.CBGHIICBG.FFC', 14, 'C-2,F1,I1,D2,A2,G-4,H-3,A-2,D-2,F-3,I-3,C2,D2,A3'],
    ['DDCC.EK....EKAA..EK.G.JJH.GBBBHFFIII', 12, 'A2,C1,D1,G-1,B-1,J-1,K-1,H-1,F-1,I-1,E3,A1'],
    ['..KKC..IIICJ..AACJ...BFFE..BGGEDD.HH', 12, 'A-1,B-1,E-1,D-1,G-3,B2,F-3,B-1,H-2,C3,J-1,A3'],
    ['.HGGII.HJKKKAAJ...C..D..CBBD.EC..FFE', 12, 'D-1,E-2,B3,D1,J2,A2,H1,G-1,I-1,K-1,E-2,A2'],
    ['.HHJ.D..EJ.DAAE.G...E.G.BIFFG.BICC..', 18, 'C1,D3,G-1,F1,E2,J1,H3,J-1,A2,B-4,I-4,A-2,E-2,C-3,F-3,E2,G2,A4'],
    ['CIID..CG.DEECGAALKBBJ.LK..JHH.FFF...', 12, 'F3,H1,J1,B2,G3,A-1,B-1,D3,E-2,K-2,L-2,A3'],
    ['.BBKEEJJ.KHI..AAHICCFFGI..DDG.....LL', 14, 'A-1,B-1,D-1,K1,E-2,H-1,I-1,L-3,G1,F2,K3,F-1,I3,A3'],
    ['FF.E.....E..AA.D..ICCD..I.HBBBGGH...', 13, 'A1,F1,I-3,A-1,C-1,H-2,B-3,D1,E1,F3,E-1,H-2,A4'],
    ['....J.EHHGJ.EAAGJF..II.F..CDBB..CD..', 12, 'E-1,A-1,F-2,G-1,I-2,C-2,D-2,B-4,C1,D1,J3,A4'],
    ['.DDDJ..GEEJH.GAAJH.GB.FF.CB....CII..', 12, 'H-1,I1,B1,F-2,J1,D1,G-1,F-2,B-1,I-1,J2,A2'],
    ['.GG..BCCC..BAAF..H..F..H..I.DD..I.EE', 12, 'D-1,E-1,G-1,H2,B2,C3,F-2,A3,F2,C-1,B-2,A1'],
    ['.EE...F.IIHDFAACHD..JCH...JCGG..BBB.', 12, 'B-2,D-1,E-1,F2,A-1,I-2,C-1,J-3,G-3,C2,H2,A4'],
    ['.....D..BBED..AAEDCC.GKKF..GIIFJJHHH', 12, 'A-1,B-1,C1,E-1,F-1,G-3,I-1,J-1,H-1,K-1,D3,A3'],
    ['..FCC...FDDDHAAB.KHLLBIK.EJJI..EGGG.', 12, 'H-2,A-1,I-1,J2,B1,L-1,F3,C-1,D-2,I-2,K-2,A4'],
    ['..HHEK..GGEK..AAEK...CJJ.IICDD..FFBB', 12, 'A-1,F-2,B-2,G-1,H-1,C-3,I-1,D-2,J-2,E3,K3,A3'],
    ['.JHHEI.JCLEIAACL.IKFFFG.K.DBG.K.DB..', 17, 'E1,G1,F1,I3,H2,C-1,L-1,A2,J3,A-2,C1,L1,H-4,C-1,E-1,L-1,A4'],
    ['..KKDFEE.GDFJAAGDFJ..GCCI..HHHI..BB.', 12, 'B-2,E1,J-2,I-2,H-3,K-1,G-1,C-3,D3,F3,G3,A3'],
    ['....C.II..CJFAA.CJF.G.DDHHG..E.BBB.E', 12, 'D-1,E-1,B2,G1,I1,F-1,D-3,G-1,B-2,C3,J-1,A3'],
    ['....EE.II..G.AA..G.JJHHG.DCCBB.D..FF', 14, 'A1,E-1,F-1,G-1,H1,I1,J1,D-3,C-1,B-1,J-1,H-1,G3,A2'],
    ['H.....H...G.AAC.G.KBCDDFKBCEIFJJJEIF', 17, 'C-2,F-3,D1,E-4,D-2,G-1,I-1,J3,B1,K1,D-2,C3,A3,C-1,J-1,F3,A1'],
    ['CCCDJ...BDJ.AABI.....I..E.GGHHEKKFFF', 17, 'G-1,I1,D1,J1,C3,B-1,A1,E-4,A-1,G-1,B3,A1,E1,C-3,D-1,J-1,A3'],
    ['...I.....IHD.AAIHD..C..GBFCEEGBF.JJ.', 15, 'D-1,G-1,E1,H-1,J1,I3,A1,F-4,A-2,C-3,I-2,E-3,G1,I2,A4'],
    ['.JKIID.JK..DHAAF.EH..F.EH.CB..GGCB..', 17, 'C-1,E1,D1,G1,H1,I1,F-2,A1,J3,A-2,F1,K1,I-4,D-1,F-1,K-1,A4'],
    ['HHH.F...C.F.AAC.....CJJJDGGG.BDEEIIB', 14, 'D-1,E-1,F1,H3,C-1,J-1,B-3,G2,J1,C3,H-2,B-1,F-1,A4'],
    ['.JJB..G..BDDGCAAKF.CIIKF..E.KLHHE..L', 15, 'C-1,I-2,J-1,K1,A1,E-4,H2,I2,C3,A-2,I-1,B3,D-1,F-2,A3'],
    ['..H.GG..HCCD.AAEJD.FFEJD.IIBBB....KK', 13, 'A-1,F-1,H2,C-3,G-4,E-2,H-2,I-1,B-1,J-2,K-1,D2,A4'],
    ['LHHF.JLIIFCJAAD.C.EED....KGBB..KG...', 17, 'B1,C1,F3,H2,I2,D-2,A1,E1,L4,A-1,E-1,D2,H-3,I-3,C-2,D-2,A4'],
    ['...D.....D..AA.DH.B...H.BEFFHGBECC.G', 14, 'E-1,C-1,G-4,H-1,F2,D3,A2,E-3,A-1,D-2,F-3,D2,H2,A3'],
    ['B.....B...C.BAA.CGHHD.CG..DEEEFF....', 13, 'C-1,D1,G-2,H3,D-1,F1,B3,A-1,D-3,E-2,H-1,C3,A4'],
    ['HFIEE.HFI.BKHFAABK.CC.D.JJ..D..GG...', 12, 'C1,G1,J2,F3,H3,A-2,I1,E-3,B-1,I-1,K-1,A4']
  ]
};
// ---------- engine ----------
export function parse(b) { const seen = {}, P = [];
  for (let k = 0; k < 36; k++) { const ch = b[k]; if (ch === '.' || ch === 'o') continue; const r = Math.floor(k / 6), c = k % 6;
    if (!seen[ch]) { seen[ch] = { ch, r, c, n: 1 }; P.push(seen[ch]); } else { seen[ch].n++; seen[ch].h = seen[ch].r === r; } }
  P.sort((a, b2) => (a.ch === 'A' ? -1 : b2.ch === 'A' ? 1 : a.ch < b2.ch ? -1 : 1));
  return P.map(p => ({ ch: p.ch, h: !!p.h, len: p.n, fixed: p.h ? p.r : p.c, pos: p.h ? p.c : p.r })); }
export function grid(P, pos) { const g = new Int8Array(36).fill(-1);
  P.forEach((p, i) => { const q = pos ? pos[i] : p.pos; for (let k = 0; k < p.len; k++) g[p.h ? p.fixed * 6 + q + k : (q + k) * 6 + p.fixed] = i; }); return g; }
// The free range [lo, hi] a piece can slide to, given the other pieces.
export function range(P, pos, i) { const g = grid(P, pos), p = P[i], q = pos[i], at = x => p.h ? g[p.fixed * 6 + x] : g[x * 6 + p.fixed];
  let lo = q, hi = q; while (lo - 1 >= 0 && at(lo - 1) < 0) lo--; while (hi + p.len <= 5 && at(hi + p.len) < 0) hi++; return [lo, hi]; }
export const solved = pos => pos[0] >= 4;
// Breadth-first search for an optimal solution from pos (used by the tests and to double-check every stored level).
export function solve(P, pos0, cap = 400000) { const key = a => String.fromCharCode(...a.map(x => x + 48));
  const start = Array.from(pos0); if (solved(start)) return []; const prev = new Map([[key(start), null]]); let fr = [start];
  while (fr.length) { const nx = [];
    for (const s of fr) { for (let i = 0; i < P.length; i++) { const [lo, hi] = range(P, s, i);
      for (let q = lo; q <= hi; q++) { if (q === s[i]) continue; const t = s.slice(); t[i] = q; const k = key(t); if (prev.has(k)) continue; prev.set(k, [key(s), i, q - s[i]]);
        if (solved(t)) { const out = []; let cur = k; while (prev.get(cur)) { const [pk, pi, d] = prev.get(cur); out.unshift([pi, d]); cur = pk; } return out; }
        nx.push(t); if (prev.size > cap) return null; } } }
    fr = nx; }
  return null; }
export function levelOf(pool, n) { const L = LEVELS[pool][n]; if (!L) return null; const [b, opt, sol] = L; const P = parse(b);
  const idx = {}; P.forEach((p, i) => { idx[p.ch] = i; });
  return { b, opt, P, sol: sol ? sol.split(',').map(m => [idx[m[0]], +m.slice(1)]) : [] }; }
export const COUNTS = Object.fromEntries(Object.keys(LEVELS).map(k => [k, LEVELS[k].length]));
export const stars = (moves, opt) => moves <= opt ? 3 : moves <= Math.ceil(opt * 1.5) ? 2 : 1;
// ---------- art ----------
const COLORS = ['#f4f6f6', '#9aa5a7', '#1b2426', '#cfe9ec', '#5e6b6d', '#dfe4e4', '#0b3a40', '#b8c1c2', '#3a4648'];
const lighten = (hex, a) => { const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, f = x => Math.round(x + (255 - x) * a); return `rgb(${f(r)},${f(g)},${f(b)})`; };
const darken = (hex, a) => { const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, f = x => Math.round(x * (1 - a)); return `rgb(${f(r)},${f(g)},${f(b)})`; };
// Each vehicle is drawn facing right in a (len*100) x 100 box; vertical ones are rotated.
function vehicle(kind, col, L, uid) { const w = L * 100, dk = darken(col, .28), lt = lighten(col, .35), glass = '#203033', gl = 'rgba(255,255,255,.35)';
  const shadow = `<rect x="10" y="14" width="${w - 16}" height="78" rx="22" fill="rgba(0,0,0,.28)"/>`;
  const wheels = xs => xs.map(x => `<rect x="${x}" y="9" width="26" height="12" rx="5" fill="#111"/><rect x="${x}" y="79" width="26" height="12" rx="5" fill="#111"/>`).join('');
  if (kind === 'target') return `${shadow}${wheels([28, 140])}<rect x="6" y="12" width="188" height="76" rx="24" fill="#017785" stroke="#014b54" stroke-width="3"/>
    <rect x="6" y="12" width="188" height="20" rx="10" fill="rgba(255,255,255,.12)"/><path d="M128 20h22q12 0 16 12v36q-4 12-16 12h-22z" fill="${glass}"/><path d="M132 25h14l4 6v6h-18z" fill="${gl}"/>
    <path d="M44 22h16v56H44q-10-2-12-12V34q2-10 12-12z" fill="${glass}"/><rect x="64" y="22" width="60" height="56" rx="10" fill="#028a99"/>
    <rect x="66" y="45" width="56" height="10" fill="#fff" opacity=".9"/><circle cx="94" cy="50" r="15" fill="#fff"/><text x="94" y="57" text-anchor="middle" font-family="Gilda,Georgia,serif" font-size="21" fill="#017785">R</text>
    <rect x="186" y="18" width="7" height="16" rx="3" fill="#fff"/><rect x="186" y="66" width="7" height="16" rx="3" fill="#fff"/><rect x="6" y="20" width="5" height="12" rx="2" fill="#d9eef0"/><rect x="6" y="68" width="5" height="12" rx="2" fill="#d9eef0"/>`;
  if (kind === 'sedan' || kind === 'suv') { const suv = kind === 'suv';
    return `${shadow}${wheels([28, 140])}<rect x="8" y="${suv ? 10 : 13}" width="184" height="${suv ? 80 : 74}" rx="${suv ? 14 : 24}" fill="${col}" stroke="${dk}" stroke-width="3"/>
    <path d="M${suv ? 140 : 128} 20h18q12 0 14 12v36q-2 12-14 12h-18z" fill="${glass}"/><path d="M${suv ? 144 : 132} 25h12l4 6v6h-16z" fill="${gl}"/>
    <path d="M${suv ? 32 : 40} 22h14v56H${suv ? 32 : 40}q-8-2-10-12V34q2-10 10-12z" fill="${glass}"/>
    <rect x="${suv ? 50 : 58}" y="22" width="${suv ? 86 : 66}" height="56" rx="${suv ? 6 : 10}" fill="${lt}"/>${suv ? `<path d="M58 30h72M58 70h72" stroke="${dk}" stroke-width="4" stroke-linecap="round"/>` : ''}
    <rect x="186" y="19" width="6" height="14" rx="3" fill="#fff" opacity=".9"/><rect x="186" y="67" width="6" height="14" rx="3" fill="#fff" opacity=".9"/>`; }
  if (kind === 'van') return `${shadow}${wheels([24, 146])}<rect x="6" y="11" width="188" height="78" rx="16" fill="${col}" stroke="${dk}" stroke-width="3"/>
    <path d="M150 20h18q14 2 16 14v32q-2 12-16 14h-18z" fill="${glass}"/><rect x="16" y="20" width="128" height="60" rx="8" fill="${lt}"/><path d="M40 20v60M80 20v60M120 20v60" stroke="${dk}" stroke-width="2" opacity=".35"/>`;
  if (kind === 'truck') return `<rect x="10" y="12" width="${w - 16}" height="80" rx="12" fill="rgba(0,0,0,.28)"/>${wheels([30, 70, 230])}
    <rect x="6" y="9" width="200" height="82" rx="8" fill="${col}" stroke="${dk}" stroke-width="3"/><path d="M20 22h170M20 38h170M20 54h170M20 70h170" stroke="${dk}" stroke-width="2" opacity=".3"/>
    <rect x="212" y="13" width="82" height="74" rx="16" fill="${lt}" stroke="${dk}" stroke-width="3"/><path d="M262 20h16q12 2 13 14v32q-1 12-13 14h-16z" fill="${glass}"/><path d="M266 25h10l4 6v6h-14z" fill="${gl}"/>
    <rect x="286" y="19" width="6" height="12" rx="3" fill="#fff"/><rect x="286" y="69" width="6" height="12" rx="3" fill="#fff"/>`;
  if (kind === 'shuttle') return `${shadow}${wheels([30, 236])}<rect x="8" y="13" width="284" height="74" rx="18" fill="${col}" stroke="${dk}" stroke-width="3"/>
    ${[40, 100, 160, 220].map(x => `<rect x="${x - 18}" y="22" width="36" height="56" rx="8" fill="${dk}" opacity=".55"/>`).join('')}
    <rect x="16" y="16" width="250" height="68" rx="14" fill="#fff" opacity=".88" stroke="#c9d2d3" stroke-width="2"/><path d="M50 16v68M95 16v68M140 16v68M185 16v68M230 16v68" stroke="#d6dcdd" stroke-width="3"/>
    <path d="M270 22h10q10 2 10 12v32q0 10-10 12h-10z" fill="${glass}" opacity=".85"/><text x="141" y="58" text-anchor="middle" font-family="Gilda,Georgia,serif" font-size="26" fill="${col === '#f4f6f6' ? '#017785' : dk}" opacity=".8">R</text>`;
  // boat on a trailer
  return `<rect x="10" y="40" width="${w - 20}" height="24" rx="6" fill="rgba(0,0,0,.2)"/><rect x="6" y="46" width="34" height="8" rx="3" fill="#555f61"/><circle cx="8" cy="50" r="7" fill="#2a3234"/>
    ${wheels([120, 160])}<rect x="34" y="20" width="250" height="60" rx="8" fill="none" stroke="#6b7678" stroke-width="5"/>
    <path d="M44 16h170q60 0 84 34q-24 34-84 34H44q-8 0-8-8V24q0-8 8-8z" fill="${col}" stroke="${dk}" stroke-width="3"/><path d="M58 28h150q40 0 60 22q-20 22-60 22H58z" fill="${lt}"/>
    <rect x="120" y="34" width="56" height="32" rx="8" fill="${glass}" opacity=".8"/><path d="M182 50h70" stroke="${dk}" stroke-width="3" stroke-dasharray="6 6"/><circle cx="74" cy="50" r="9" fill="#fff" stroke="${dk}" stroke-width="2"/>`;
}
function carSVG(p, i) { const L = p.len, w = L * 100;
  const kind = i === 0 ? 'target' : L === 3 ? ['truck', 'shuttle', 'boat'][p.ch.charCodeAt(0) % 3] : ['sedan', 'suv', 'van', 'sedan'][p.ch.charCodeAt(0) % 4];
  const col = i === 0 ? '#017785' : COLORS[(p.ch.charCodeAt(0) * 7) % COLORS.length];
  const inner = vehicle(kind, col, L, p.ch); const flip = !p.h && (p.ch.charCodeAt(0) % 2);
  if (p.h) return `<svg viewBox="0 0 ${w} 100" preserveAspectRatio="none">${inner}</svg>`;
  return `<svg viewBox="0 0 100 ${w}" preserveAspectRatio="none"><g transform="${flip ? `translate(0 ${w}) rotate(-90)` : `translate(100 0) rotate(90)`}">${inner}</g></svg>`; }
// ---------- sound ----------
let AC = null; const ac = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { AC = null; } return AC; };
function tone(f, d, type = 'sine', vol = .08, f2 = null, delay = 0) { const a = ac(); if (!a) return; const t = a.currentTime + delay, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + .02); }
const SFX = { snap: () => tone(520, .06, 'triangle', .05), bump: () => tone(110, .12, 'sine', .14, 70), honk: () => { tone(392, .16, 'square', .025); tone(494, .16, 'square', .02); },
  win: () => [523, 659, 784, 1047].forEach((f, k) => tone(f, .22, 'triangle', .06, null, k * .09)), rx: () => tone(300, .05, 'triangle', .03) };
// ---------- the game ----------
export function mount(stage, ctx) {
  const V = ctx.variant || {}, MODE = V.mode || 'levels', POOL = V.pool || 'medium', THINK = V.think || 40, PACE = V.pace || 1.2;
  const NAME = { beginner: 'Beginner', easy: 'Easy', medium: 'Medium', hard: 'Hard', daily: 'Daily' }[POOL] || 'Medium';
  const NL = LEVELS[POOL].length, SK = 'rp:parkout:' + POOL;
  const store = { get() { try { return JSON.parse(localStorage.getItem(SK) || '{}'); } catch (e) { return {}; } }, set(o) { try { localStorage.setItem(SK, JSON.stringify(o)); } catch (e) {} } };
  const dayKey = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const dayNum = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  let SP = 1, alive = true, phase = 'start', moves = 0, hist = [], drag = null, AI = null, raf = 0; const timers = new Set();
  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); if (alive) fn(); }, ms * SP); timers.add(t); return t; };
  const S = store.get(); let li;
  if (MODE === 'daily') li = ((dayNum() * 7919) % NL + NL) % NL;
  else if (MODE === 'race') li = Math.floor(Math.random() * NL);
  else li = Math.min(NL - 1, S.next != null ? S.next : 0);
  let LVL = levelOf(POOL, li), pos = LVL.P.map(p => p.pos);
  stage.innerHTML = `<style>
  .po-wrap{position:relative;display:flex;flex-direction:column;align-items:center;gap:10px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;font-family:Manrope,system-ui,sans-serif;color:#0d1517;width:100%}
  .po-top{display:flex;align-items:center;justify-content:space-between;gap:8px;width:var(--bw,100%);box-sizing:border-box}
  .po-chip{display:flex;flex-direction:column;justify-content:center;min-height:56px;padding:4px 14px;border-radius:16px;background:#fff;border:2px solid #d9eef0;box-sizing:border-box;line-height:1.15}
  .po-chip b{font-size:18px;font-weight:800}.po-chip small{font-size:12px;font-weight:700;color:#5e6b6d;text-transform:uppercase;letter-spacing:.04em}
  .po-stars{display:flex;gap:2px}.po-stars svg{width:22px;height:22px}
  .po-bd{position:relative;border-radius:22px;background:#c9d0d1;box-shadow:0 0 0 3px #a9b3b4,0 10px 26px rgba(1,75,84,.18);overflow:hidden;touch-action:none}
  .po-lot{position:absolute;border-radius:12px;background:#3a4446;overflow:visible}
  .po-lot:before{content:"";position:absolute;inset:0;border-radius:12px;background:var(--lines);opacity:.9}
  .po-lot .po-mark{position:absolute;right:4%;bottom:3%;width:24%;height:6%;background:url(/play-preview/img/logo-white.png) center/contain no-repeat;opacity:.13;pointer-events:none}
  .po-exit{position:absolute;background:#3a4446;display:flex;align-items:center;justify-content:center;overflow:hidden}
  .po-exit i{display:block;width:40%;height:34%;border-right:5px solid #b3dde2;border-top:5px solid #b3dde2;transform:rotate(45deg);opacity:.85;margin-left:-10%;animation:poChev 1.6s infinite}
  @keyframes poChev{0%,100%{opacity:.25}50%{opacity:.95}}
  .po-sign{position:absolute;font:800 12px Manrope,sans-serif;letter-spacing:.08em;color:#fff;background:#017785;border-radius:6px;padding:3px 6px;text-align:center;line-height:1}
  .po-arm{position:absolute;height:9px;border-radius:5px;background:repeating-linear-gradient(90deg,#fff 0 12px,#0d1517 12px 24px);transform-origin:50% 0;transition:transform .5s ease;box-shadow:0 2px 3px rgba(0,0,0,.3)}
  .po-arm.up{transform:rotate(-80deg)}
  .po-car{position:absolute;left:0;top:0;will-change:transform;touch-action:none;cursor:grab;z-index:2}
  .po-car svg{display:block;width:100%;height:100%;pointer-events:none}
  .po-car.drag{z-index:5;filter:drop-shadow(0 6px 8px rgba(0,0,0,.35))}
  .po-car.snap{transition:transform .16s cubic-bezier(.25,1.5,.5,1)}
  .po-car.t0:after{content:"";position:absolute;inset:2px;border-radius:30px;box-shadow:0 0 0 3px rgba(179,221,226,.75);pointer-events:none;animation:poGlow 2.4s infinite}
  
  @keyframes poGlow{0%,100%{opacity:.25}50%{opacity:1}}
  .po-car.wig svg{animation:poWig .35s}@keyframes poWig{25%{transform:rotate(-2deg)}75%{transform:rotate(2deg)}}
  .po-car.nudge svg{animation:poNud .22s}@keyframes poNud{50%{transform:translate(var(--nx,0),var(--ny,0))}}
  .po-car.out{transition:transform .75s cubic-bezier(.5,0,.9,.4)}
  .po-flash{position:absolute;inset:0;background:radial-gradient(circle at 80% 42%,rgba(255,255,255,.9),rgba(179,221,226,.35) 40%,transparent 70%);opacity:0;pointer-events:none;z-index:6}
  .po-flash.on{animation:poFl 1s ease-out}@keyframes poFl{0%{opacity:0}25%{opacity:1}100%{opacity:0}}
  .po-spark{position:absolute;width:10px;height:10px;border-radius:2px;z-index:7;pointer-events:none;animation:poSp 1s ease-out forwards}
  @keyframes poSp{to{transform:translate(var(--dx),var(--dy)) rotate(260deg);opacity:0}}
  .po-bar{display:flex;gap:10px;justify-content:center;width:var(--bw,100%)}
  .po-btn{min-height:56px;min-width:56px;padding:0 18px;border:2px solid #b3dde2;border-radius:16px;background:#fff;color:#014b54;font:800 16px Manrope,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;touch-action:none;cursor:pointer}
  .po-btn svg{width:22px;height:22px}.po-btn:disabled{opacity:.35}.po-btn.tdov{background:#eef7f8}
  .po-btn.pri{background:#017785;border-color:#017785;color:#fff}.po-btn.pri.tdov{background:#014b54}
  .po-ov{position:absolute;inset:-4px;border-radius:22px;display:flex;align-items:center;justify-content:center;background:rgba(1,75,84,.55);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);z-index:10}
  .po-card{background:#fff;border-radius:22px;padding:20px 22px;text-align:center;width:min(88%,420px);box-sizing:border-box;box-shadow:0 20px 50px rgba(0,0,0,.25);max-height:92%;overflow:auto}
  .po-card h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:30px;margin:6px 0 2px}.po-card p{margin:6px 0 12px;color:#33494c;font-weight:600;font-size:15px;line-height:1.35}
  .po-logo{display:block;width:150px;height:40px;margin:0 auto;background:url(/play-preview/img/logo.png) center/contain no-repeat}
  .po-pick{display:flex;align-items:center;justify-content:center;gap:10px;margin:8px 0 14px}
  .po-pick .po-btn{padding:0;width:56px;font-size:24px}.po-pick b{min-width:120px;font-size:20px}.po-pick small{display:block;font-size:13px;color:#5e6b6d;font-weight:700}
  .po-go{min-width:200px}
  .po-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(58px,1fr));gap:8px;margin:10px 0 14px;max-height:52vh;overflow:auto;touch-action:pan-y;padding:2px}
  .po-grid button{min-height:58px;border-radius:14px;border:2px solid #d9eef0;background:#fff;font:800 17px Manrope,sans-serif;color:#0d1517;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;touch-action:pan-y}
  .po-grid button.cur{border-color:#017785;box-shadow:0 0 0 2px #017785}.po-grid button.done{background:#eef7f8}.po-grid button span{font-size:10px;color:#017785;letter-spacing:1px}
  .po-race{display:flex;align-items:center;gap:10px;width:var(--bw,100%);box-sizing:border-box;padding:8px 12px;border-radius:16px;background:#fff;border:2px solid #d9eef0}
  .po-mini{flex:0 0 auto;border-radius:8px;background:#3a4446;position:relative;box-shadow:0 0 0 3px #c9d0d1}
  .po-mini div{position:absolute;border-radius:3px}
  .po-rinfo{flex:1;min-width:0}.po-rinfo b{font-size:16px}.po-rinfo div{font-size:14px;color:#33494c;font-weight:700;margin-top:2px}
  .po-prog{height:10px;border-radius:5px;background:#eef7f8;margin-top:6px;overflow:hidden}.po-prog i{display:block;height:100%;width:0;background:#0d1517;border-radius:5px;transition:width .3s linear}
  .po-done{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(.6);opacity:0;background:#fff;border-radius:20px;padding:14px 22px;text-align:center;z-index:8;box-shadow:0 14px 34px rgba(0,0,0,.3);transition:all .35s cubic-bezier(.3,1.5,.5,1);pointer-events:none;min-width:200px}
  .po-done.on{opacity:1;transform:translate(-50%,-50%) scale(1)}.po-done h4{font-family:Gilda,Georgia,serif;font-weight:400;font-size:28px;margin:4px 0}.po-done .po-stars{justify-content:center}.po-done .po-stars svg{width:34px;height:34px}
  .po-done .po-logo{width:110px;height:28px}
  .po-mvs,.po-tb{display:none}
  @media (max-width:560px){.po-mvc{display:none}.po-mvs{display:block}.po-tb{display:flex;padding:0;width:56px;flex:0 0 56px}.po-bar #poUndo,.po-bar #poRst{display:none}.po-top{gap:6px}.po-top .po-chip:first-child{flex:1}}
  @media (max-width:520px){.po-card{padding:16px 14px}.po-card h3{font-size:26px}.po-card p{font-size:14px;margin:4px 0 8px}.po-chip{padding:4px 10px}.po-chip b{font-size:16px}.po-btn{padding:0 12px;font-size:15px}.po-stars svg{width:18px;height:18px}}
  </style>
  <div class="po-wrap" id="poW">
    ${MODE === 'race' ? `<div class="po-race"><div class="po-mini" id="poMini"></div><div class="po-rinfo"><b>Relaxtay</b><div id="poRS">Waiting for you to start</div><div class="po-prog"><i id="poRP"></i></div></div></div>` : ''}
    <div class="po-top"><div class="po-chip"><small id="poLvT">${MODE === 'daily' ? 'Daily puzzle' : MODE === 'race' ? 'Race · ' + NAME : NAME}</small><b id="poLv">Level ${li + 1}</b><small class="po-mvs" style="text-transform:none;letter-spacing:0">Moves <span id="poMv2">0</span> / best <span id="poOpt2">${LVL.opt}</span></small></div>
      <div class="po-chip po-mvc" style="align-items:center"><small>Moves</small><b><span id="poMv">0</span> <span style="color:#5e6b6d;font-size:14px">/ best <span id="poOpt">${LVL.opt}</span></span></b></div>
      <div class="po-chip" style="align-items:center"><small id="poStL">${MODE === 'race' ? 'Stars' : 'Your best'}</small><div class="po-stars" id="poSt"></div></div><button class="po-btn po-tb" data-a="undo" aria-label="Undo" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7L4 12l5 5"/><path d="M4 12h10a6 6 0 010 12"/></svg></button><button class="po-btn po-tb" data-a="rst" aria-label="Restart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v6h6"/><path d="M5 15a8 8 0 102-8.5L4 10"/></svg></button></div>
    <div class="po-bd" id="poB"><div class="po-lot" id="poL"><div class="po-mark"></div></div><div class="po-exit" id="poE"><i></i></div><div class="po-arm" id="poArm"></div><div class="po-sign" id="poSign">EXIT</div><div class="po-flash" id="poF"></div><div class="po-done" id="poD"></div></div>
    <div class="po-bar"><button class="po-btn" id="poUndo" data-a="undo" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7L4 12l5 5"/><path d="M4 12h10a6 6 0 010 12"/></svg>Undo</button>
      <button class="po-btn" id="poRst" data-a="rst"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v6h6"/><path d="M5 15a8 8 0 102-8.5L4 10"/></svg>Restart</button>
      ${MODE === 'levels' ? `<button class="po-btn" id="poLvls"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>Levels</button>` : ''}</div>
  </div>`;
  const $ = s => stage.querySelector(s), B = $('#poB'), LOT = $('#poL'), WR = $('#poW');
  const starSVG = (on, c = '#017785') => `<svg viewBox="0 0 24 24"><path d="M12 2.6l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.9l-5.8 3.2 1.4-6.4L2.7 9.3l6.5-.7z" fill="${on ? c : '#e3e8e8'}" stroke="${on ? '#014b54' : '#c3cccd'}" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
  const starsHTML = n => [1, 2, 3].map(k => starSVG(k <= n)).join('');
  let cell = 60, cars = [];
  function layout() { const avail = Math.min(stage.clientWidth || WR.clientWidth || 360, 800), vh = window.innerHeight || 800;
    const top = B.getBoundingClientRect().top + (window.scrollY || 0), narrow = (stage.clientWidth || 400) < 560; let nav = 0; try { let el = document.elementFromPoint((window.innerWidth || 400) / 2, vh - 4); while (el && el !== document.body) { const cs = getComputedStyle(el); if (cs.position === 'fixed' || cs.position === 'sticky') { nav = el.getBoundingClientRect().height; break; } el = el.parentElement; } } catch (e) {} const room = (vh - top - nav - (narrow ? 8 : 78)) / .95;
    const bw = Math.max(Math.min(avail, 300), Math.min(avail, top > 0 && top < vh - 300 ? room : vh - (MODE === 'race' ? 420 : 330)));
    const pad = Math.round(bw * .035), exitW = Math.max(36, Math.round(bw * .085)); cell = Math.floor((bw - pad - exitW) / 6); const gw = cell * 6, bh = gw + pad * 2, W2 = pad + gw + exitW;
    WR.style.setProperty('--bw', W2 + 'px'); B.style.width = W2 + 'px'; B.style.height = bh + 'px';
    Object.assign(LOT.style, { left: pad + 'px', top: pad + 'px', width: gw + 'px', height: gw + 'px' });
    LOT.style.setProperty('--lines', `repeating-linear-gradient(90deg,transparent 0 ${cell - 2}px,rgba(255,255,255,.16) ${cell - 2}px ${cell}px),repeating-linear-gradient(0deg,transparent 0 ${cell - 2}px,rgba(255,255,255,.08) ${cell - 2}px ${cell}px)`);
    const E = $('#poE'); Object.assign(E.style, { left: (pad + gw - 2) + 'px', top: (pad + cell * 2 + 3) + 'px', width: (exitW + 4) + 'px', height: (cell - 6) + 'px' });
    const arm = $('#poArm'); Object.assign(arm.style, { left: (pad + gw + exitW * .5 - 4) + 'px', top: (pad + cell * 2 + 2) + 'px', width: '9px', height: (cell - 4) + 'px', background: 'repeating-linear-gradient(0deg,#fff 0 10px,#0d1517 10px 20px)' });
    const sg = $('#poSign'); Object.assign(sg.style, { left: (pad + gw + 2) + 'px', top: (pad + cell * 2 - 22) + 'px', width: (exitW - 4) + 'px', fontSize: Math.max(8.5, Math.min(13, exitW / 4.4)) + 'px', letterSpacing: exitW < 50 ? '0' : '.08em', padding: exitW < 50 ? '3px 1px' : '3px 6px' });
    if (!cars.length) build(); else place(); if (AI) miniDraw(); }
  function build() { LOT.querySelectorAll('.po-car').forEach(e => e.remove()); cars = LVL.P.map((p, i) => { const d = document.createElement('div'); d.className = 'po-car' + (i === 0 ? ' t0' : '') + (p.h ? '' : ' v'); d.dataset.i = i; d.innerHTML = carSVG(p, i); LOT.appendChild(d); return d; }); place(); }
  const xyOf = (i, q) => { const p = LVL.P[i]; return p.h ? [q * cell, p.fixed * cell] : [p.fixed * cell, q * cell]; };
  function place() { LVL.P.forEach((p, i) => { const d = cars[i]; d.style.width = (p.h ? p.len : 1) * cell + 'px'; d.style.height = (p.h ? 1 : p.len) * cell + 'px'; if (drag && drag.i === i) return; const [x, y] = xyOf(i, pos[i]); d.style.transform = `translate(${x}px,${y}px)`; }); }
  function hud() { $('#poMv').textContent = $('#poMv2').textContent = moves; $('#poOpt').textContent = $('#poOpt2').textContent = LVL.opt; $('#poLv').textContent = 'Level ' + (li + 1); stage.querySelectorAll('[data-a=undo]').forEach(b => { b.disabled = !hist.length || phase !== 'play'; });
    const st = store.get(), best = MODE === 'race' ? 0 : MODE === 'daily' ? (st.day === dayKey() ? st.dstars || 0 : 0) : (st.stars || {})[li] || 0; if (phase !== 'won') $('#poSt').innerHTML = starsHTML(best); }
  // ---- start / level choice ----
  function startCard() { phase = 'start'; const st = store.get(), bs = (st.stars || {})[li] || 0, dailyDone = MODE === 'daily' && st.day === dayKey();
    const text = MODE === 'race' ? `Same parking lot, two boards. Slide the cars and get your teal car out of the gate before Relaxtay does. Relaxtay thinks for ${THINK} seconds, then starts moving.`
      : MODE === 'daily' ? `One puzzle for everyone today (${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}). Can you do it in ${LVL.opt} moves?${dailyDone ? `<br><b style="color:#017785">Solved today ${'★'.repeat(st.dstars || 1)}</b>` : ''}`
      : POOL === 'beginner' ? 'Drag the cars out of the way and drive the teal car out of the gate on the right!' : `Slide the cars and trucks along their lanes and drive the teal Relaxtay car out of the exit gate. Best possible: ${LVL.opt} moves.`;
    const ov = document.createElement('div'); ov.className = 'po-ov'; ov.id = 'poOv';
    ov.innerHTML = `<div class="po-card"><span class="po-logo" role="img" aria-label="Relaxtay"></span><h3>Park Out</h3><p>${text}</p>
      ${MODE === 'levels' ? `<div class="po-pick"><button class="po-btn" data-a="prev" aria-label="Previous level">‹</button><b>Level ${li + 1}<small>of ${NL} · best ${LVL.opt} moves</small><span class="po-stars" style="justify-content:center;margin-top:2px">${starsHTML(bs)}</span></b><button class="po-btn" data-a="next" aria-label="Next level">›</button></div>` : ''}
      <button class="po-btn pri po-go" data-a="go">${MODE === 'race' ? 'Start the race' : 'Start'}</button></div>`;
    WR.appendChild(ov); hud(); ctx.status(MODE === 'race' ? 'Tap Start the race' : 'Tap Start to play'); }
  function setLevel(n) { li = (n + NL) % NL; LVL = levelOf(POOL, li); pos = LVL.P.map(p => p.pos); moves = 0; hist = []; cars = []; build(); const ov = $('#poOv'); if (ov) ov.remove(); startCard(); }
  function levelsSheet() { const st = store.get(), ss = st.stars || {}; const ov = document.createElement('div'); ov.className = 'po-ov'; ov.id = 'poOv2';
    ov.innerHTML = `<div class="po-card"><h3>${NAME} levels</h3><p>${NL} parking lots. Tap one to play it.</p><div class="po-grid">${Array.from({ length: NL }, (_, k) => `<button data-lv="${k}" class="${k === li ? 'cur' : ''} ${ss[k] ? 'done' : ''}">${k + 1}<span>${ss[k] ? '★'.repeat(ss[k]) : ''}</span></button>`).join('')}</div><button class="po-btn" data-a="close">Close</button></div>`;
    WR.appendChild(ov); }
  function go() { const ov = $('#poOv'); if (ov) ov.remove(); phase = 'play'; moves = 0; hist = []; t0 = performance.now(); hud(); ctx.status(POOL === 'beginner' ? 'Drag a car to slide it' : 'Drag the cars. Get the teal car out of the gate →'); if (MODE === 'race') raceStart(); }
  let t0 = 0;
  // ---- moves ----
  function commit(i, q, quiet) { const from = pos[i]; if (q === from) return false; hist.push([i, from]); pos[i] = q; moves++; if (!quiet) SFX.snap(); hud(); return true; }
  function undo() { if (phase !== 'play' || !hist.length) return; const [i, q] = hist.pop(); pos[i] = q; moves = Math.max(0, moves - 1); cars[i].classList.add('snap'); place(); later(() => cars[i] && cars[i].classList.remove('snap'), 200); SFX.rx(); hud(); }
  function restart() { if (phase !== 'play') return; pos = LVL.P.map(p => p.pos); moves = 0; hist = []; cars.forEach(c => c.classList.add('snap')); place(); later(() => cars.forEach(c => c.classList.remove('snap')), 220); hud(); SFX.rx(); }
  function blockerAt(i, dir) { const p = LVL.P[i], g = grid(LVL.P, pos), q = dir > 0 ? pos[i] + p.len : pos[i] - 1; if (q < 0 || q > 5) return -1; return p.h ? g[p.fixed * 6 + q] : g[q * 6 + p.fixed]; }
  function bump(i, dir) { SFX.bump(); try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} const b = blockerAt(i, dir); if (b >= 0) { const c = cars[b], p = LVL.P[i]; c.style.setProperty('--nx', p.h ? dir * 4 + 'px' : '0'); c.style.setProperty('--ny', p.h ? '0' : dir * 4 + 'px'); c.classList.remove('nudge'); void c.offsetWidth; c.classList.add('nudge'); } }
  // ---- drag ----
  const onDown = e => { if (e.button > 0) return; const btn = e.target.closest && e.target.closest('button,[data-a],[data-lv]');
    if (btn) { if (btn.disabled) return; if (btn.closest('.po-grid')) { press = { id: e.pointerId, b: btn, x: e.clientX, y: e.clientY }; return; } e.preventDefault(); press = { id: e.pointerId, b: btn, x: e.clientX, y: e.clientY }; btn.classList.add('tdov'); return; }
    const c = e.target.closest && e.target.closest('.po-car'); if (!c || phase !== 'play' || drag) { if (stage.contains(e.target)) e.preventDefault(); return; } e.preventDefault(); ac();
    const i = +c.dataset.i, p = LVL.P[i]; let [lo, hi] = range(LVL.P, pos, i); const exitOK = i === 0 && hi >= 4; if (exitOK) hi = 6.6;
    drag = { i, id: e.pointerId, sx: p.h ? e.clientX : e.clientY, ox: e.clientX, oy: e.clientY, q0: pos[i], lo, hi, cur: pos[i] * cell, bumped: 0, moved: false };
    try { c.setPointerCapture(e.pointerId); } catch (er) {} c.classList.remove('snap'); c.classList.add('drag'); };
  const onMove = e => { if (!drag || e.pointerId !== drag.id) return; e.preventDefault(); const p = LVL.P[drag.i], v = (p.h ? e.clientX : e.clientY) - drag.sx;
    if (Math.abs(v) > 4) drag.moved = true; const raw = drag.q0 * cell + v, lo = drag.lo * cell, hi = drag.hi * cell; let x = Math.max(lo, Math.min(hi, raw));
    const over = raw < lo ? raw - lo : raw > hi ? raw - hi : 0; if (Math.abs(over) > 6) { if (!drag.bumped) { drag.bumped = Math.sign(over); bump(drag.i, drag.bumped); } } else if (Math.abs(over) < 2) drag.bumped = 0;
    x += Math.max(-9, Math.min(9, over * .25)); drag.cur = x; const q = Math.round(x / cell); if (q !== drag.lastQ) { if (drag.lastQ != null && q >= 0 && q <= 6 - p.len) SFX.rx(); drag.lastQ = q; }
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (!drag) return; const P2 = LVL.P[drag.i]; cars[drag.i].style.transform = P2.h ? `translate(${drag.cur}px,${P2.fixed * cell}px)` : `translate(${P2.fixed * cell}px,${drag.cur}px)`; }); };
  let press = null;
  const onUp = e => { if (press && e.pointerId === press.id) { const pr = press; press = null; pr.b.classList.remove('tdov'); if (e.type !== 'pointercancel' && Math.hypot(e.clientX - pr.x, e.clientY - pr.y) < 24) action(pr.b); return; }
    if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; const c = cars[d.i], p = LVL.P[d.i]; c.classList.remove('drag');
    if (!d.moved) { c.classList.remove('wig'); void c.offsetWidth; c.classList.add('wig'); if (d.i === 0) SFX.honk(); else SFX.rx(); place(); return; }
    let q = Math.round(Math.max(d.lo * cell, Math.min(d.hi * cell, d.cur)) / cell);
    if (d.i === 0 && q >= 4 && d.hi > 5) { commit(0, 4, true); driveOff(); return; }
    q = Math.max(0, Math.min(6 - p.len, q)); c.classList.add('snap'); commit(d.i, q); place(); later(() => c.classList.remove('snap'), 200);
    if (d.i === 0 && solved(pos)) driveOff(); };
  function action(b) { const a = b.dataset.a, lv = b.dataset.lv; if (lv != null) { const o = $('#poOv2'); o && o.remove(); setLevel(+lv); return; }
    if (a === 'undo') return undo(); if (a === 'rst') return restart(); if (b.id === 'poLvls') { if (phase === 'play' || phase === 'start') levelsSheet(); return; }
    if (a === 'go') return go(); if (a === 'prev') return setLevel(li - 1); if (a === 'next') return setLevel(li + 1); if (a === 'close') { const o = $('#poOv2'); o && o.remove(); } }
  // ---- win ----
  function sparks() { const r = B.getBoundingClientRect(), ex = r.width - 20, ey = parseFloat(LOT.style.top) + cell * 2.5;
    for (let k = 0; k < 22; k++) { const s = document.createElement('div'); s.className = 'po-spark'; const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 120; s.style.left = ex + 'px'; s.style.top = ey + 'px'; s.style.background = ['#017785', '#fff', '#b3dde2', '#0d1517'][k % 4]; s.style.setProperty('--dx', Math.cos(a) * d - 60 + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px'); B.appendChild(s); later(() => s.remove(), 1100); } }
  function driveOff() { phase = 'won'; if (AI) AI.stop = true; const secs = Math.round((performance.now() - t0) / 1000), sn = stars(moves, LVL.opt);
    const c = cars[0]; c.classList.remove('snap'); c.classList.add('out'); $('#poArm').classList.add('up'); void c.offsetWidth; c.style.transform = `translate(${cell * 8.2}px,${cell * 2}px)`;
    SFX.win(); $('#poF').classList.add('on'); sparks();
    const st = store.get(); st.stars = st.stars || {}; if (MODE !== 'race') st.stars[li] = Math.max(st.stars[li] || 0, sn); if (MODE === 'levels') st.next = (li + 1) % NL; if (MODE === 'daily') { st.day = dayKey(); st.dstars = Math.max(st.day === dayKey() && st.dstars || 0, sn); } store.set(st);
    $('#poSt').innerHTML = starsHTML(sn); $('#poStL').textContent = 'Stars'; stage.querySelectorAll('[data-a=undo]').forEach(b => { b.disabled = true; });
    const D = $('#poD'); D.innerHTML = `<span class="po-logo" role="img" aria-label="Relaxtay"></span><h4>Parked out!</h4><div class="po-stars">${starsHTML(sn)}</div><div style="font-weight:700;color:#33494c;margin-top:4px">${moves} moves · best ${LVL.opt}</div>`;
    later(() => D.classList.add('on'), 380);
    ctx.status(sn === 3 ? `Perfect! ${moves} moves, the best possible.` : `Out in ${moves} moves. The best is ${LVL.opt}.`);
    later(() => { const lbl = MODE === 'daily' ? 'Daily puzzle' : MODE === 'race' ? 'Race' : NAME + ' level ' + (li + 1);
      ctx.win({ title: MODE === 'race' ? 'You beat Relaxtay!' : 'Parked out!', text: `${lbl}: out in ${moves} moves (best possible ${LVL.opt}) · ${'★'.repeat(sn)}${'☆'.repeat(3 - sn)}${MODE === 'race' ? ` · ${secs}s` : ''}`, score: moves }); }, 1700); }
  // ---- race vs Relaxtay ----
  function miniDraw() { const M = $('#poMini'); if (!M || !AI) return; const mc = Math.max(11, Math.min(16, Math.floor((B.clientWidth || 300) / 48))); M.style.width = mc * 6 + 'px'; M.style.height = mc * 6 + 'px';
    if (!M.children.length) LVL.P.forEach((p, i) => { const d = document.createElement('div'); d.style.background = i === 0 ? '#017785' : ['#f4f6f6', '#9aa5a7', '#cfe9ec', '#6b7678'][i % 4]; M.appendChild(d); });
    LVL.P.forEach((p, i) => { const d = M.children[i], q = AI.pos[i]; Object.assign(d.style, { left: (p.h ? q : p.fixed) * mc + 2 + 'px', top: (p.h ? p.fixed : q) * mc + 2 + 'px', width: (p.h ? p.len : 1) * mc - 4 + 'px', height: (p.h ? 1 : p.len) * mc - 4 + 'px', transition: 'left .35s,top .35s', opacity: i === 0 && AI.out ? 0 : 1 }); }); }
  function raceStart() { AI = { pos: LVL.P.map(p => p.pos), k: 0, stop: false, out: false, t: performance.now() }; miniDraw(); const RS = $('#poRS'), RP = $('#poRP'); const total = THINK + LVL.sol.length * PACE;
    const tick = () => { if (!alive || AI.stop) return; const el = (performance.now() - AI.t) / 1000 / SP; RP.style.width = Math.min(100, el / total * 100) + '%';
      if (el < THINK) { RS.textContent = `Thinking… ${Math.ceil(THINK - el)}s`; later(tick, 250); return; }
      const want = Math.min(LVL.sol.length, Math.floor((el - THINK) / PACE) + 1);
      while (AI.k < want) { const [i, d] = LVL.sol[AI.k++]; AI.pos[i] += d; }
      RS.textContent = `Moving · ${AI.k} of ${LVL.sol.length} moves`; miniDraw();
      if (AI.k >= LVL.sol.length) { AI.out = true; AI.stop = true; later(() => { miniDraw(); raceLost(); }, 400); return; } later(tick, 200); };
    tick(); }
  function raceLost() { if (phase !== 'play') return; phase = 'lost'; $('#poRS').textContent = 'Parked out first!'; $('#poRP').style.width = '100%'; SFX.bump(); stage.querySelectorAll('[data-a=undo]').forEach(b => { b.disabled = true; });
    ctx.status('Relaxtay got out first.'); later(() => ctx.lose({ title: 'Relaxtay parked out first', text: `Relaxtay thought for ${THINK}s and got out in ${LVL.sol.length} moves. You made ${moves}. Tap New game to race a new lot.` }), 500); }
  // ---- wiring ----
  let GU = 0; const ghost = e => { if (performance.now() < GU && !stage.contains(e.target)) { e.preventDefault(); e.stopPropagation(); } }; document.addEventListener('click', ghost, true);
  const tm = e => { if (drag) e.preventDefault(); };
  stage.addEventListener('pointerdown', onDown); window.addEventListener('pointermove', onMove, { passive: false }); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
  document.addEventListener('touchmove', tm, { passive: false });
  let lastW = 0; const ro = new ResizeObserver(() => { const w = stage.clientWidth; if (alive && Math.abs(w - lastW) > 1) { lastW = w; requestAnimationFrame(() => alive && layout()); } }); ro.observe(stage); const onRs = () => alive && layout(); window.addEventListener('resize', onRs);
  layout(); startCard(); later(layout, 120);
  stage._po = { get phase() { return phase; }, get moves() { return moves; }, get level() { return li; }, get opt() { return LVL.opt; }, get sol() { return LVL.sol; }, get pos() { return pos.slice(); }, get P() { return LVL.P; }, get cell() { return cell; },
    get ai() { return AI && { k: AI.k, n: LVL.sol.length, out: AI.out }; }, counts: COUNTS, speed(x) { SP = x; }, setLevel, go,
    solveNow() { return solve(LVL.P, pos); },
    // screen point at the middle of vehicle i, and the pixel vector for sliding it d cells
    grab(i) { const r = cars[i].getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, vec(i, d) { const p = LVL.P[i]; return p.h ? [d * cell, 0] : [0, d * cell]; } };
  return { destroy() { alive = false; if (AI) AI.stop = true; ro.disconnect(); window.removeEventListener('resize', onRs); timers.forEach(clearTimeout); timers.clear(); document.removeEventListener('click', ghost, true); document.removeEventListener('touchmove', tm);
    window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp); cancelAnimationFrame(raf); } };
}
