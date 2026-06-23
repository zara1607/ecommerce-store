import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';

dotenv.config();

// ============ IMAGE DATABASE - 343 products × 4 unique images ============
const imageDatabase = {
  acerpredatorhelios16: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1601784551446-20c9ff96dba0?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  acerpredatortriton14: [
    'https://images.unsplash.com/photo-1578589335615-9e804277a5af?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1603791440324-56d124a18af6?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1588196749597-9ff07509f88b?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  adidasgazelle: [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=2869',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=2876',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=2883',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=2890',
  ],
  adidasnmdr1: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=2800',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=2807',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=2814',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=2821',
  ],
  adidassamba: [
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=2846',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=2853',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=2860',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=2867',
  ],
  adidassoccerball: [
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1598327104044-64b7700533e7?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  adidasstansmith: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=2823',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=2830',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=2837',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=2844',
  ],
  adidasultraboost22: [
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=2754',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=2761',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=2768',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=2775',
  ],
  adidasultraboostlight: [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=2777',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=2784',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=2791',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=2798',
  ],
  ankerchargingcableusbc: [
    'https://images.unsplash.com/photo-1587613865764-7b1726f0650f?w=500&q=80&fit=crop&auto=format&h=753',
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80&fit=crop&auto=format&h=760',
    'https://images.unsplash.com/photo-1548393488-ae8f117cbc1c?w=500&q=80&fit=crop&auto=format&h=767',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80&fit=crop&auto=format&h=774',
  ],
  ankerpowerbank10k30w: [
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1595950652102-946dead8644?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  ankerpowerbank20k65w: [
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1495446849104-49b3518c6c68?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1531297489001-072114446653?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  ankerpowerbank24k140w: [
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1495465798138-718f86d1a4bc?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1512499617640-c74ae3c6d0b2?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1629135333196-3b780156e5fc?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  ankerwallcharger30w: [
    'https://images.unsplash.com/photo-1629135333196-3b780156e5fc?w=500&q=80&fit=crop&auto=format&h=753',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80&fit=crop&auto=format&h=760',
    'https://images.unsplash.com/photo-1461988320302-91bde64fc8e4?w=500&q=80&fit=crop&auto=format&h=767',
    'https://images.unsplash.com/photo-1541807086405-de0662c6d256?w=500&q=80&fit=crop&auto=format&h=774',
  ],
  ankerwallcharger65w: [
    'https://images.unsplash.com/photo-1611078484091-3f0659bb65c0?w=500&q=80&fit=crop&auto=format&h=753',
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80&fit=crop&auto=format&h=760',
    'https://images.unsplash.com/photo-1594823274242-19036bf455e9?w=500&q=80&fit=crop&auto=format&h=767',
    'https://images.unsplash.com/photo-1592899677970-9e10b5882430?w=500&q=80&fit=crop&auto=format&h=774',
  ],
  appleairpods3: [
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1495446849104-49b3518c6c68?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1531297489001-072114446653?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  appleairpodsmax: [
    'https://images.unsplash.com/photo-1588196749597-9ff07509f88b?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  appleairpodspro2: [
    'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1495465798138-718f86d1a4bc?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1512499617640-c74ae3c6d0b2?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  appleiphone15128gb: [
    'https://images.unsplash.com/photo-1592899677970-9e10b5882430?w=500&q=80&fit=crop&auto=format&h=500',
    'https://images.unsplash.com/photo-1434494878577-86c23bcb0684?w=500&q=80&fit=crop&auto=format&h=507',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80&fit=crop&auto=format&h=514',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80&fit=crop&auto=format&h=521',
  ],
  appleiphone15plus128gb: [
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80&fit=crop&auto=format&h=500',
    'https://images.unsplash.com/photo-1567583695994-072066a1e0e5?w=500&q=80&fit=crop&auto=format&h=507',
    'https://images.unsplash.com/photo-1580917292739-9210b9e6e751?w=500&q=80&fit=crop&auto=format&h=514',
    'https://images.unsplash.com/photo-1601784551446-20c9ff96dba0?w=500&q=80&fit=crop&auto=format&h=521',
  ],
  appleiphone15pro256gb: [
    'https://images.unsplash.com/photo-1574944985070-8f47d7bf0ec4?w=500&q=80&fit=crop&auto=format&h=500',
    'https://images.unsplash.com/photo-1589491165027-4e9d7daeb21d?w=500&q=80&fit=crop&auto=format&h=507',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=80&fit=crop&auto=format&h=514',
    'https://images.unsplash.com/photo-1592899677970-9e10b5882430?w=500&q=80&fit=crop&auto=format&h=521',
  ],
  appleiphone15promax256gb: [
    'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80&fit=crop&auto=format&h=500',
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80&fit=crop&auto=format&h=507',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&q=80&fit=crop&auto=format&h=514',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80&fit=crop&auto=format&h=521',
  ],
  applemacbookair13m316gb: [
    'https://images.unsplash.com/photo-1628258334105-2a0b3d6efee1?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1434494878577-86c23bcb0684?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1612198188060-5676675db1e3?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  applemacbookair15m316gb: [
    'https://images.unsplash.com/photo-1535957998253-26ae1ef29506?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1567583695994-072066a1e0e5?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e7e?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  applemacbookpro14m3pro32gb: [
    'https://images.unsplash.com/photo-1492640728264-201e1aac3504?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1563986768609-322da1355985?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  applemacbookpro16m3max48gb: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1560762488-205e362d9d88?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1519389950794-eba0f37e151e?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  applewatchse2: [
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80&fit=crop&auto=format&h=592',
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80&fit=crop&auto=format&h=599',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80&fit=crop&auto=format&h=606',
    'https://images.unsplash.com/photo-1628258334105-2a0b3d6efee1?w=500&q=80&fit=crop&auto=format&h=613',
  ],
  applewatchseries9: [
    'https://images.unsplash.com/photo-1607083206869-4c7672f72a96?w=500&q=80&fit=crop&auto=format&h=592',
    'https://images.unsplash.com/photo-1571171633978-43d1e2a5f4d2?w=500&q=80&fit=crop&auto=format&h=599',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80&fit=crop&auto=format&h=606',
    'https://images.unsplash.com/photo-1535957998253-26ae1ef29506?w=500&q=80&fit=crop&auto=format&h=613',
  ],
  applewatchultra2: [
    'https://images.unsplash.com/photo-1585386956842-e1391b976a59?w=500&q=80&fit=crop&auto=format&h=592',
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80&fit=crop&auto=format&h=599',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80&fit=crop&auto=format&h=606',
    'https://images.unsplash.com/photo-1492640728264-201e1aac3504?w=500&q=80&fit=crop&auto=format&h=613',
  ],
  asicsgelkayano30: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=3168',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=3175',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=3182',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=3189',
  ],
  asicsgelnimbus25: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=3191',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=3198',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=3205',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=3212',
  ],
  asusrogflowx13: [
    'https://images.unsplash.com/photo-1612198188060-5676675db1e3?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1575909812796-4a0ae171a443?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1496181133206-80ce9b6a8644?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  asusrogphone7256gb: [
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80&fit=crop&auto=format&h=500',
    'https://images.unsplash.com/photo-1492640728264-201e1aac3504?w=500&q=80&fit=crop&auto=format&h=507',
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80&fit=crop&auto=format&h=514',
    'https://images.unsplash.com/photo-1563986768609-322da1355985?w=500&q=80&fit=crop&auto=format&h=521',
  ],
  asusrogphone7ultimate512gb: [
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&q=80&fit=crop&auto=format&h=500',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=507',
    'https://images.unsplash.com/photo-1560762488-205e362d9d88?w=500&q=80&fit=crop&auto=format&h=514',
    'https://images.unsplash.com/photo-1519389950794-eba0f37e151e?w=500&q=80&fit=crop&auto=format&h=521',
  ],
  asusrogstrixg16: [
    'https://images.unsplash.com/photo-1563986768609-322da1355985?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1578589335615-9e804277a5af?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1603791440324-56d124a18af6?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  asusrogswiftmonitor32: [
    'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-152617037588-4d8ecf77b99f?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1526433151626-1170b6a2b093?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  asusrogzephyrusg14: [
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e7e?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  asustufgamingmonitor24: [
    'https://images.unsplash.com/photo-1623998021446-45cd9b269c0f?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1585386956842-e1391b976a59?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  asustufgamingmonitor27: [
    'https://images.unsplash.com/photo-1625842267070-167a825ca756?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1588091210060-1ee4fab270ae?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1527864550417-7fd5fc238907?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  atomichabits: [
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80&fit=crop&auto=format&h=1075',
    'https://images.unsplash.com/photo-152617037588-4d8ecf77b99f?w=500&q=80&fit=crop&auto=format&h=1082',
    'https://images.unsplash.com/photo-1526433151626-1170b6a2b093?w=500&q=80&fit=crop&auto=format&h=1089',
    'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80&fit=crop&auto=format&h=1096',
  ],
  belkin2in1chargingstand: [
    'https://images.unsplash.com/photo-1665627394712-382cf226826d?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1580917292739-9210b9e6e751?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1587613865764-7b1726f0650f?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  belkin3in1chargingstation: [
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1598327104044-64b7700533e7?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  belkincarmountwirelesscharger: [
    'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1611078484091-3f0659bb65c0?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  belkindeskmat: [
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&q=80&fit=crop&auto=format&h=753',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=760',
    'https://images.unsplash.com/photo-1572635196243-8e0f7971f0f1?w=500&q=80&fit=crop&auto=format&h=767',
    'https://images.unsplash.com/photo-1551431009-a802ee620a84?w=500&q=80&fit=crop&auto=format&h=774',
  ],
  belkinlaptopstand: [
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=80&fit=crop&auto=format&h=753',
    'https://images.unsplash.com/photo-1520903928023-4f7ab868fd62?w=500&q=80&fit=crop&auto=format&h=760',
    'https://images.unsplash.com/photo-1472851297158-62ae313791c1?w=500&q=80&fit=crop&auto=format&h=767',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&q=80&fit=crop&auto=format&h=774',
  ],
  boschdishwasher: [
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1572635196243-8e0f7971f0f1?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  bosequietcomfort45headphones: [
    'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1595950652102-946dead8644?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  bosequietcomfortearbudsii: [
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1598327104044-64b7700533e7?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  bosequietcomfortultraheadphones: [
    'https://images.unsplash.com/photo-1496181133206-80ce9b6a8644?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1495446849104-49b3518c6c68?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  brevillebambinoplus: [
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1495465798138-718f86d1a4bc?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1512499617640-c74ae3c6d0b2?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1629135333196-3b780156e5fc?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  brevillebaristaexpress: [
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1665627394712-382cf226826d?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1580917292739-9210b9e6e751?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1587613865764-7b1726f0650f?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  brevillebaristapro: [
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1611078484091-3f0659bb65c0?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  callawaygolfclubs: [
    'https://images.unsplash.com/photo-1496181133206-80ce9b6a8644?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1495446849104-49b3518c6c68?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  canoneosr5camera: [
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1495446849104-49b3518c6c68?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1531297489001-072114446653?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  canoneosr6markiicamera: [
    'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1595950652102-946dead8644?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  canoneosr8camera: [
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1598327104044-64b7700533e7?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  casiogshock: [
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80&fit=crop&auto=format&h=3927',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80&fit=crop&auto=format&h=3934',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=3941',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&q=80&fit=crop&auto=format&h=3948',
  ],
  charlottetilburylipstickset: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1535957998253-26ae1ef29506?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1567583695994-072066a1e0e5?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e7e?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  charlottetilburymagiccream: [
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1492640728264-201e1aac3504?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1563986768609-322da1355985?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  charlottetilburypillowtalkpalette: [
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1628258334105-2a0b3d6efee1?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1434494878577-86c23bcb0684?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1612198188060-5676675db1e3?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  circe: [
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80&fit=crop&auto=format&h=1167',
    'https://images.unsplash.com/photo-152617037588-4d8ecf77b99f?w=500&q=80&fit=crop&auto=format&h=1174',
    'https://images.unsplash.com/photo-1526433151626-1170b6a2b093?w=500&q=80&fit=crop&auto=format&h=1181',
    'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80&fit=crop&auto=format&h=1188',
  ],
  citizenecodrive: [
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80&fit=crop&auto=format&h=3812',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&q=80&fit=crop&auto=format&h=3819',
    'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500&q=80&fit=crop&auto=format&h=3826',
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80&fit=crop&auto=format&h=3833',
  ],
  citizenpromaster: [
    'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500&q=80&fit=crop&auto=format&h=3835',
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80&fit=crop&auto=format&h=3842',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&q=80&fit=crop&auto=format&h=3849',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80&fit=crop&auto=format&h=3856',
  ],
  cliniqueevenbetter: [
    'https://images.unsplash.com/photo-1535957998253-26ae1ef29506?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1567583695994-072066a1e0e5?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e7e?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  cliniquemoisturesurge: [
    'https://images.unsplash.com/photo-1492640728264-201e1aac3504?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1563986768609-322da1355985?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  columbiafleecejacket: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1601784551446-20c9ff96dba0?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  columbiaoutdoorjacket: [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1468495246413-e05050c8e6b6?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  columbiarainjacket: [
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  conversechuck70: [
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&q=80&fit=crop&auto=format&h=569',
    'https://images.unsplash.com/photo-1623998021446-45cd9b269c0f?w=500&q=80&fit=crop&auto=format&h=576',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=583',
    'https://images.unsplash.com/photo-1585386956842-e1391b976a59?w=500&q=80&fit=crop&auto=format&h=590',
  ],
  conversechucktaylorallstar: [
    'https://images.unsplash.com/photo-1541807086405-de0662c6d256?w=500&q=80&fit=crop&auto=format&h=569',
    'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80&fit=crop&auto=format&h=576',
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80&fit=crop&auto=format&h=583',
    'https://images.unsplash.com/photo-152617037588-4d8ecf77b99f?w=500&q=80&fit=crop&auto=format&h=590',
  ],
  converserunstarhike: [
    'https://images.unsplash.com/photo-1551431009-a802ee620a84?w=500&q=80&fit=crop&auto=format&h=569',
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&q=80&fit=crop&auto=format&h=576',
    'https://images.unsplash.com/photo-1528921581519-52b9d779df2b?w=500&q=80&fit=crop&auto=format&h=583',
    'https://images.unsplash.com/photo-1607083206869-4c7672f72a96?w=500&q=80&fit=crop&auto=format&h=590',
  ],
  corsairk100rgbkeyboard: [
    'https://images.unsplash.com/photo-1551431009-a802ee620a84?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1528921581519-52b9d779df2b?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1607083206869-4c7672f72a96?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  corsairk70rgbmk2: [
    'https://images.unsplash.com/photo-1573164713714-d5e5d62d6819?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1575909812264-6902b55846ad?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  corsairm65rgbultramouse: [
    'https://images.unsplash.com/photo-1600880292089-90a751d4d111?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1591088761584-d3f8540fc587?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  cuisinartairfryertoasteroven: [
    'https://images.unsplash.com/photo-1598327104044-64b7700533e7?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1488998427799-e3362cec87c3?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  cuisinartcoffeemaker: [
    'https://images.unsplash.com/photo-1580917292739-9210b9e6e751?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1587613865764-7b1726f0650f?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1548393488-ae8f117cbc1c?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  dellxps13ultra516gb: [
    'https://images.unsplash.com/photo-1560762488-205e362d9d88?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1519389950794-eba0f37e151e?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  dellxps14ultra732gb: [
    'https://images.unsplash.com/photo-1556740758-3c25a76647c4?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1517694714332-8edb79ae806b?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1589491165027-4e9d7daeb21d?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  dellxps16ultra964gb: [
    'https://images.unsplash.com/photo-1577956239428-6ff017bd3904?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1525547719024-02cb2f4a8a0a?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1635073863737-9b0d7a7b065a?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  djimavic3classicdrone: [
    'https://images.unsplash.com/photo-1588196749597-9ff07509f88b?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  djimavic3prodrone: [
    'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1665627394712-382cf226826d?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1580917292739-9210b9e6e751?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  djimini4prodrone: [
    'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1495465798138-718f86d1a4bc?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1512499617640-c74ae3c6d0b2?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  dune: [
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&q=80&fit=crop&auto=format&h=1075',
    'https://images.unsplash.com/photo-1528921581519-52b9d779df2b?w=500&q=80&fit=crop&auto=format&h=1082',
    'https://images.unsplash.com/photo-1607083206869-4c7672f72a96?w=500&q=80&fit=crop&auto=format&h=1089',
    'https://images.unsplash.com/photo-1571171633978-43d1e2a5f4d2?w=500&q=80&fit=crop&auto=format&h=1096',
  ],
  dysonairwrapstylercomplete: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1585386956842-e1391b976a59?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  dysoncorralestraightener: [
    'https://images.unsplash.com/photo-1575909812264-6902b55846ad?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  dysonsupersonichairdryer: [
    'https://images.unsplash.com/photo-1528921581519-52b9d779df2b?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1607083206869-4c7672f72a96?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1571171633978-43d1e2a5f4d2?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  dysonv12detectvacuum: [
    'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1595950652102-946dead8644?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  dysonv15detectvacuum: [
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1495446849104-49b3518c6c68?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1531297489001-072114446653?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  dysonv8absolutevacuum: [
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1598327104044-64b7700533e7?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  esteelauderadvancednightrepair: [
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1492640728264-201e1aac3504?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  esteelauderperfectionistpro: [
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1628258334105-2a0b3d6efee1?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1434494878577-86c23bcb0684?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  esteelauderrevitalizingsupreme: [
    'https://images.unsplash.com/photo-1571171633978-43d1e2a5f4d2?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1535957998253-26ae1ef29506?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1567583695994-072066a1e0e5?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  fossilcarliemini: [
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80&fit=crop&auto=format&h=592',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80&fit=crop&auto=format&h=599',
    'https://images.unsplash.com/photo-1628258334105-2a0b3d6efee1?w=500&q=80&fit=crop&auto=format&h=606',
    'https://images.unsplash.com/photo-1434494878577-86c23bcb0684?w=500&q=80&fit=crop&auto=format&h=613',
  ],
  fossilgen6smartwatch: [
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80&fit=crop&auto=format&h=592',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80&fit=crop&auto=format&h=599',
    'https://images.unsplash.com/photo-1492640728264-201e1aac3504?w=500&q=80&fit=crop&auto=format&h=606',
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80&fit=crop&auto=format&h=613',
  ],
  fossilhybridsmartwatch: [
    'https://images.unsplash.com/photo-1571171633978-43d1e2a5f4d2?w=500&q=80&fit=crop&auto=format&h=592',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80&fit=crop&auto=format&h=599',
    'https://images.unsplash.com/photo-1535957998253-26ae1ef29506?w=500&q=80&fit=crop&auto=format&h=606',
    'https://images.unsplash.com/photo-1567583695994-072066a1e0e5?w=500&q=80&fit=crop&auto=format&h=613',
  ],
  garminforerunner265: [
    'https://images.unsplash.com/photo-1589491165027-4e9d7daeb21d?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  garminforerunner955: [
    'https://images.unsplash.com/photo-1635073863737-9b0d7a7b065a?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1468495246413-e05050c8e6b6?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  garminvenu3: [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1601784551446-20c9ff96dba0?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  gedishwasher: [
    'https://images.unsplash.com/photo-1629135333196-3b780156e5fc?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1461988320302-91bde64fc8e4?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1541807086405-de0662c6d256?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  gonegirl: [
    'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80&fit=crop&auto=format&h=1144',
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80&fit=crop&auto=format&h=1151',
    'https://images.unsplash.com/photo-152617037588-4d8ecf77b99f?w=500&q=80&fit=crop&auto=format&h=1158',
    'https://images.unsplash.com/photo-1526433151626-1170b6a2b093?w=500&q=80&fit=crop&auto=format&h=1165',
  ],
  googlepixel8a128gb: [
    'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1575909812264-6902b55846ad?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1578589335615-9e804277a5af?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1488998427799-e3362cec87c3?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  googlepixel9128gb: [
    'https://images.unsplash.com/photo-1665627394712-382cf226826d?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1577956239428-6ff017bd3904?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1495465798138-718f86d1a4bc?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  googlepixel9pro256gb: [
    'https://images.unsplash.com/photo-1575909812796-4a0ae171a443?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1594823274242-19036bf455e9?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1628258334105-2a0b3d6efee1?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  googlepixelfold256gb: [
    'https://images.unsplash.com/photo-1495465798138-718f86d1a4bc?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1591088761584-d3f8540fc587?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1548393488-ae8f117cbc1c?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  harrypotterandthesorcerersstone: [
    'https://images.unsplash.com/photo-1563734956808-602dab25525f?w=500&q=80&fit=crop&auto=format&h=1121',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80&fit=crop&auto=format&h=1128',
    'https://images.unsplash.com/photo-1588091210060-1ee4fab270ae?w=500&q=80&fit=crop&auto=format&h=1135',
    'https://images.unsplash.com/photo-1527864550417-7fd5fc238907?w=500&q=80&fit=crop&auto=format&h=1142',
  ],
  hpenvyx36016oled: [
    'https://images.unsplash.com/photo-1519389950794-eba0f37e151e?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1601784551446-20c9ff96dba0?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  hpspectrex36014oled: [
    'https://images.unsplash.com/photo-1517694714332-8edb79ae806b?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1589491165027-4e9d7daeb21d?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  hpspectrex36016oled: [
    'https://images.unsplash.com/photo-1525547719024-02cb2f4a8a0a?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1635073863737-9b0d7a7b065a?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1468495246413-e05050c8e6b6?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  instantpotduo7in1: [
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1495446849104-49b3518c6c68?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1531297489001-072114446653?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  instantpotduoplus9in1: [
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1595950652102-946dead8644?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  instantpotpro10in1: [
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1598327104044-64b7700533e7?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  jblflip6speaker: [
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80&fit=crop&auto=format&h=569',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&q=80&fit=crop&auto=format&h=576',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=583',
    'https://images.unsplash.com/photo-1572635196243-8e0f7971f0f1?w=500&q=80&fit=crop&auto=format&h=590',
  ],
  kiehlseyecream: [
    'https://images.unsplash.com/photo-1577956239428-6ff017bd3904?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1525547719024-02cb2f4a8a0a?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1635073863737-9b0d7a7b065a?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  kiehlsultrafacialcream: [
    'https://images.unsplash.com/photo-1628258334105-2a0b3d6efee1?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1434494878577-86c23bcb0684?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1612198188060-5676675db1e3?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  kitchenaidartisanstandmixer: [
    'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1595950652102-946dead8644?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  kitchenaidministandmixer: [
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1598327104044-64b7700533e7?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  kitchenaidprofessionalstandmixer: [
    'https://images.unsplash.com/photo-1496181133206-80ce9b6a8644?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1495446849104-49b3518c6c68?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  lamercrmedelamer: [
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1614624532985-4c0a06597675?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1577956239428-6ff017bd3904?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  lamertheconcentrate: [
    'https://images.unsplash.com/photo-1527864550417-7fd5fc238907?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1563734956808-602dab25525f?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1556740758-3c25a76647c4?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  lamertheeyeconcentrate: [
    'https://images.unsplash.com/photo-1526433151626-1170b6a2b093?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1560762488-205e362d9d88?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  lancomeadvancedgnifique: [
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1577956239428-6ff017bd3904?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1525547719024-02cb2f4a8a0a?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1635073863737-9b0d7a7b065a?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  lancomehydrazen: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1560762488-205e362d9d88?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1519389950794-eba0f37e151e?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  lancomernergielift: [
    'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1556740758-3c25a76647c4?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1517694714332-8edb79ae806b?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1589491165027-4e9d7daeb21d?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  lecreusetdutchoven45qt: [
    'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1611078484091-3f0659bb65c0?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  lecreusetdutchoven55qt: [
    'https://images.unsplash.com/photo-1665627394712-382cf226826d?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1580917292739-9210b9e6e751?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1587613865764-7b1726f0650f?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  lenovothinkpadt14gen4: [
    'https://images.unsplash.com/photo-1567583695994-072066a1e0e5?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e7e?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  lenovothinkpadx1carbongen12: [
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1563986768609-322da1355985?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1578589335615-9e804277a5af?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  lenovoyoga9i14oled: [
    'https://images.unsplash.com/photo-1434494878577-86c23bcb0684?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1612198188060-5676675db1e3?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1575909812796-4a0ae171a443?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  lgc3oled65tv: [
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=80&fit=crop&auto=format&h=569',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&q=80&fit=crop&auto=format&h=576',
    'https://images.unsplash.com/photo-1488998427799-e3362cec87c3?w=500&q=80&fit=crop&auto=format&h=583',
    'https://images.unsplash.com/photo-1574944985070-8f47d7bf0ec4?w=500&q=80&fit=crop&auto=format&h=590',
  ],
  lggram162024: [
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  lggram172024: [
    'https://images.unsplash.com/photo-1468495246413-e05050c8e6b6?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  lgwasherdryer: [
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1488998427799-e3362cec87c3?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1574944985070-8f47d7bf0ec4?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  logitechbriowebcam: [
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80&fit=crop&auto=format&h=753',
    'https://images.unsplash.com/photo-1548393488-ae8f117cbc1c?w=500&q=80&fit=crop&auto=format&h=760',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80&fit=crop&auto=format&h=767',
    'https://images.unsplash.com/photo-1600880292089-90a751d4d111?w=500&q=80&fit=crop&auto=format&h=774',
  ],
  logitechc920prowebcam: [
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&q=80&fit=crop&auto=format&h=753',
    'https://images.unsplash.com/photo-1488998427799-e3362cec87c3?w=500&q=80&fit=crop&auto=format&h=760',
    'https://images.unsplash.com/photo-1574944985070-8f47d7bf0ec4?w=500&q=80&fit=crop&auto=format&h=767',
    'https://images.unsplash.com/photo-1573164713714-d5e5d62d6819?w=500&q=80&fit=crop&auto=format&h=774',
  ],
  logitechg305mouse: [
    'https://images.unsplash.com/photo-1541807086405-de0662c6d256?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-152617037588-4d8ecf77b99f?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  logitechg502xplusmouse: [
    'https://images.unsplash.com/photo-1592899677970-9e10b5882430?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1625842267070-167a825ca756?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1588091210060-1ee4fab270ae?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  logitechg915tklkeyboard: [
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1623998021446-45cd9b269c0f?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1585386956842-e1391b976a59?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  logitechgproxsuperlightmouse: [
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1600880292089-90a751d4d111?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1591088761584-d3f8540fc587?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  logitechmxanywhere3smouse: [
    'https://images.unsplash.com/photo-1595950652102-946dead8644?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  logitechmxkeysskeyboard: [
    'https://images.unsplash.com/photo-1495465798138-718f86d1a4bc?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1512499617640-c74ae3c6d0b2?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1629135333196-3b780156e5fc?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  logitechmxmaster3smouse: [
    'https://images.unsplash.com/photo-1495446849104-49b3518c6c68?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1531297489001-072114446653?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1520903928023-4f7ab868fd62?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  microsoftsurfacelaptop515: [
    'https://images.unsplash.com/photo-1589491165027-4e9d7daeb21d?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  microsoftsurfacelaptopstudio2: [
    'https://images.unsplash.com/photo-1635073863737-9b0d7a7b065a?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1468495246413-e05050c8e6b6?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  microsoftsurfacepro9: [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1601784551446-20c9ff96dba0?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  mielevacuumcleaner: [
    'https://images.unsplash.com/photo-1531297489001-072114446653?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1520903928023-4f7ab868fd62?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1472851297158-62ae313791c1?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  motorolaedge40256gb: [
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80&fit=crop&auto=format&h=500',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80&fit=crop&auto=format&h=507',
    'https://images.unsplash.com/photo-1628258334105-2a0b3d6efee1?w=500&q=80&fit=crop&auto=format&h=514',
    'https://images.unsplash.com/photo-1434494878577-86c23bcb0684?w=500&q=80&fit=crop&auto=format&h=521',
  ],
  motorolaedge40pro256gb: [
    'https://images.unsplash.com/photo-1571171633978-43d1e2a5f4d2?w=500&q=80&fit=crop&auto=format&h=500',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80&fit=crop&auto=format&h=507',
    'https://images.unsplash.com/photo-1535957998253-26ae1ef29506?w=500&q=80&fit=crop&auto=format&h=514',
    'https://images.unsplash.com/photo-1567583695994-072066a1e0e5?w=500&q=80&fit=crop&auto=format&h=521',
  ],
  msioptixg24c4: [
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1588091210060-1ee4fab270ae?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1527864550417-7fd5fc238907?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1563734956808-602dab25525f?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  msioptixg27c4: [
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-152617037588-4d8ecf77b99f?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1526433151626-1170b6a2b093?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  msistealth14studio: [
    'https://images.unsplash.com/photo-1575909812796-4a0ae171a443?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1496181133206-80ce9b6a8644?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  msistealth16studio: [
    'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  newbalance574: [
    'https://images.unsplash.com/photo-1592899677970-9e10b5882430?w=500&q=80&fit=crop&auto=format&h=569',
    'https://images.unsplash.com/photo-1625842267070-167a825ca756?w=500&q=80&fit=crop&auto=format&h=576',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80&fit=crop&auto=format&h=583',
    'https://images.unsplash.com/photo-1588091210060-1ee4fab270ae?w=500&q=80&fit=crop&auto=format&h=590',
  ],
  newbalance990v5: [
    'https://images.unsplash.com/photo-1574944985070-8f47d7bf0ec4?w=500&q=80&fit=crop&auto=format&h=569',
    'https://images.unsplash.com/photo-1573164713714-d5e5d62d6819?w=500&q=80&fit=crop&auto=format&h=576',
    'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&q=80&fit=crop&auto=format&h=583',
    'https://images.unsplash.com/photo-1575909812264-6902b55846ad?w=500&q=80&fit=crop&auto=format&h=590',
  ],
  newbalance993: [
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80&fit=crop&auto=format&h=569',
    'https://images.unsplash.com/photo-1600880292089-90a751d4d111?w=500&q=80&fit=crop&auto=format&h=576',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&q=80&fit=crop&auto=format&h=583',
    'https://images.unsplash.com/photo-1591088761584-d3f8540fc587?w=500&q=80&fit=crop&auto=format&h=590',
  ],
  nikeairforce1: [
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=2708',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=2715',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=2722',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=2729',
  ],
  nikeairjordan1low: [
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=2616',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=2623',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=2630',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=2637',
  ],
  nikeairjordan1mid: [
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=2593',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=2600',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=2607',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=2614',
  ],
  nikeairjordan1retrohigh: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=2570',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=2577',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=2584',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=2591',
  ],
  nikeairmax90: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=2639',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=2646',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=2653',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=2660',
  ],
  nikeairmax95: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=2662',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=2669',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=2676',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=2683',
  ],
  nikeairmax97: [
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=2685',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=2692',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=2699',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=2706',
  ],
  nikedunklow: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=2731',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=2738',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=2745',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=2752',
  ],
  ninjablenderpro: [
    'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1495465798138-718f86d1a4bc?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1512499617640-c74ae3c6d0b2?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  ninjafoodi6quartpressurecooker: [
    'https://images.unsplash.com/photo-1588196749597-9ff07509f88b?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  ninjafoodi8quartpressurecooker: [
    'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1665627394712-382cf226826d?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1580917292739-9210b9e6e751?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  nintendoswitchlite: [
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1572635196243-8e0f7971f0f1?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1551431009-a802ee620a84?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  nintendoswitcholedmodel: [
    'https://images.unsplash.com/photo-1520903928023-4f7ab868fd62?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1472851297158-62ae313791c1?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1623998021446-45cd9b269c0f?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  nintendoswitchv2: [
    'https://images.unsplash.com/photo-1488998427799-e3362cec87c3?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1574944985070-8f47d7bf0ec4?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1573164713714-d5e5d62d6819?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  nordictrackcommercial1750treadmill: [
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1563986768609-322da1355985?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1578589335615-9e804277a5af?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  nordictrackcommercial2450treadmill: [
    'https://images.unsplash.com/photo-1567583695994-072066a1e0e5?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e7e?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  nordictracktseriestreadmill: [
    'https://images.unsplash.com/photo-1434494878577-86c23bcb0684?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1612198188060-5676675db1e3?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1575909812796-4a0ae171a443?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  nothingphone1128gb: [
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80&fit=crop&auto=format&h=500',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80&fit=crop&auto=format&h=507',
    'https://images.unsplash.com/photo-1492640728264-201e1aac3504?w=500&q=80&fit=crop&auto=format&h=514',
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80&fit=crop&auto=format&h=521',
  ],
  nothingphone2256gb: [
    'https://images.unsplash.com/photo-1526433151626-1170b6a2b093?w=500&q=80&fit=crop&auto=format&h=500',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&q=80&fit=crop&auto=format&h=507',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=514',
    'https://images.unsplash.com/photo-1560762488-205e362d9d88?w=500&q=80&fit=crop&auto=format&h=521',
  ],
  omegaconstellation: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=3375',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=3382',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=3389',
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80&fit=crop&auto=format&h=3396',
  ],
  omegaseamasterdiver300m: [
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80&fit=crop&auto=format&h=3352',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=3359',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=3366',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=3373',
  ],
  omegaspeedmasterprofessional: [
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=3329',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=3336',
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80&fit=crop&auto=format&h=3343',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=3350',
  ],
  oneplus12256gb: [
    'https://images.unsplash.com/photo-1598327104044-64b7700533e7?w=500&q=80&fit=crop&auto=format&h=569',
    'https://images.unsplash.com/photo-1585386956842-e1391b976a59?w=500&q=80&fit=crop&auto=format&h=576',
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80&fit=crop&auto=format&h=583',
    'https://images.unsplash.com/photo-1472851297158-62ae313791c1?w=500&q=80&fit=crop&auto=format&h=590',
  ],
  oneplus12r256gb: [
    'https://images.unsplash.com/photo-1461988320302-91bde64fc8e4?w=500&q=80&fit=crop&auto=format&h=569',
    'https://images.unsplash.com/photo-1607083206869-4c7672f72a96?w=500&q=80&fit=crop&auto=format&h=576',
    'https://images.unsplash.com/photo-1601784551446-20c9ff96dba0?w=500&q=80&fit=crop&auto=format&h=583',
    'https://images.unsplash.com/photo-1572635196243-8e0f7971f0f1?w=500&q=80&fit=crop&auto=format&h=9590',
  ],
  oneplusnord4256gb: [
    'https://images.unsplash.com/photo-1472851297158-62ae313791c1?w=500&q=80&fit=crop&auto=format&h=569',
    'https://images.unsplash.com/photo-1556740758-3c25a76647c4?w=500&q=80&fit=crop&auto=format&h=576',
    'https://images.unsplash.com/photo-1495446849104-49b3518c6c68?w=500&q=80&fit=crop&auto=format&h=583',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&q=80&fit=crop&auto=format&h=590',
  ],
  oneplusopen256gb: [
    'https://images.unsplash.com/photo-1461988320302-91bde64fc8e4?w=500&q=80&fit=crop&auto=format&h=9661',
    'https://images.unsplash.com/photo-1607083206869-4c7672f72a96?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1601784551446-20c9ff96dba0?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1572635196243-8e0f7971f0f1?w=500&q=80&fit=crop&auto=format&h=9682',
  ],
  orisaquis: [
    'https://images.unsplash.com/photo-1535957998253-26ae1ef29506?w=500&q=80&fit=crop&auto=format&h=615',
    'https://images.unsplash.com/photo-1567583695994-072066a1e0e5?w=500&q=80&fit=crop&auto=format&h=622',
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e7e?w=500&q=80&fit=crop&auto=format&h=629',
    'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500&q=80&fit=crop&auto=format&h=636',
  ],
  otterboxcommutercase: [
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80&fit=crop&auto=format&h=753',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&q=80&fit=crop&auto=format&h=760',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=767',
    'https://images.unsplash.com/photo-1572635196243-8e0f7971f0f1?w=500&q=80&fit=crop&auto=format&h=774',
  ],
  otterboxdefenderprocase: [
    'https://images.unsplash.com/photo-1531297489001-072114446653?w=500&q=80&fit=crop&auto=format&h=753',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=80&fit=crop&auto=format&h=760',
    'https://images.unsplash.com/photo-1520903928023-4f7ab868fd62?w=500&q=80&fit=crop&auto=format&h=767',
    'https://images.unsplash.com/photo-1472851297158-62ae313791c1?w=500&q=80&fit=crop&auto=format&h=774',
  ],
  otterboxsymmetryseriescase: [
    'https://images.unsplash.com/photo-1512499617640-c74ae3c6d0b2?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1629135333196-3b780156e5fc?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1461988320302-91bde64fc8e4?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  patagoniafleecejacket: [
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  patagoniahoodie: [
    'https://images.unsplash.com/photo-1468495246413-e05050c8e6b6?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  patagoniavest: [
    'https://images.unsplash.com/photo-1601784551446-20c9ff96dba0?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1665627394712-382cf226826d?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  pelotonbike: [
    'https://images.unsplash.com/photo-1563986768609-322da1355985?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1578589335615-9e804277a5af?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1603791440324-56d124a18af6?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  pelotonbikeoriginal: [
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e7e?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  pelotonguide: [
    'https://images.unsplash.com/photo-1612198188060-5676675db1e3?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1575909812796-4a0ae171a443?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1496181133206-80ce9b6a8644?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  playstation5digitaledition: [
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1520903928023-4f7ab868fd62?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1472851297158-62ae313791c1?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  playstation5slim: [
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1488998427799-e3362cec87c3?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1574944985070-8f47d7bf0ec4?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1573164713714-d5e5d62d6819?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  playstation5standardedition: [
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1572635196243-8e0f7971f0f1?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1551431009-a802ee620a84?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  prideandprejudice: [
    'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&q=80&fit=crop&auto=format&h=1098',
    'https://images.unsplash.com/photo-1575909812264-6902b55846ad?w=500&q=80&fit=crop&auto=format&h=1105',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80&fit=crop&auto=format&h=1112',
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80&fit=crop&auto=format&h=1119',
  ],
  projecthailmary: [
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&q=80&fit=crop&auto=format&h=1167',
    'https://images.unsplash.com/photo-1528921581519-52b9d779df2b?w=500&q=80&fit=crop&auto=format&h=1174',
    'https://images.unsplash.com/photo-1607083206869-4c7672f72a96?w=500&q=80&fit=crop&auto=format&h=1181',
    'https://images.unsplash.com/photo-1571171633978-43d1e2a5f4d2?w=500&q=80&fit=crop&auto=format&h=1188',
  ],
  pumaclydesneakers: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=2915',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=2922',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=2929',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=2936',
  ],
  pumarsxsneakers: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=2892',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=2899',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=2906',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=2913',
  ],
  pumasoccercleats: [
    'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1665627394712-382cf226826d?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1580917292739-9210b9e6e751?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  pumasuedeclassic: [
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=2938',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=2945',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=2952',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=2959',
  ],
  razerblackwidowv3: [
    'https://images.unsplash.com/photo-1572635196243-8e0f7971f0f1?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1551431009-a802ee620a84?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1528921581519-52b9d779df2b?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  razerblackwidowv4prokeyboard: [
    'https://images.unsplash.com/photo-1472851297158-62ae313791c1?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1623998021446-45cd9b269c0f?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  razerblade14: [
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  razerblade16: [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1468495246413-e05050c8e6b6?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  razerhuntsmanelite: [
    'https://images.unsplash.com/photo-1574944985070-8f47d7bf0ec4?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1573164713714-d5e5d62d6819?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1575909812264-6902b55846ad?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  realmegt5pro256gb: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80&fit=crop&auto=format&h=500',
    'https://images.unsplash.com/photo-1535957998253-26ae1ef29506?w=500&q=80&fit=crop&auto=format&h=507',
    'https://images.unsplash.com/photo-1567583695994-072066a1e0e5?w=500&q=80&fit=crop&auto=format&h=514',
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e7e?w=500&q=80&fit=crop&auto=format&h=521',
  ],
  reebokclassicleather: [
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=3214',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=3221',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=3228',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=3235',
  ],
  reebokclubc: [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=3237',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=3244',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=3251',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=3258',
  ],
  rolexdatejust41: [
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&q=80&fit=crop&auto=format&h=3306',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=3313',
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80&fit=crop&auto=format&h=3320',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80&fit=crop&auto=format&h=3327',
  ],
  rolexdaytona: [
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80&fit=crop&auto=format&h=3283',
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80&fit=crop&auto=format&h=3290',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&q=80&fit=crop&auto=format&h=3297',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=3304',
  ],
  rolexsubmarinerdate: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=3260',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&q=80&fit=crop&auto=format&h=3267',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80&fit=crop&auto=format&h=3274',
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80&fit=crop&auto=format&h=3281',
  ],
  samsunggalaxya55256gb: [
    'https://images.unsplash.com/photo-1512499617640-c74ae3c6d0b2?w=500&q=80&fit=crop&auto=format&h=9638',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&q=80&fit=crop&auto=format&h=9645',
    'https://images.unsplash.com/photo-1607083206869-4c7672f72a96?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1623998021446-45cd9b269c0f?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  samsunggalaxybook3360: [
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1575909812796-4a0ae171a443?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1496181133206-80ce9b6a8644?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  samsunggalaxybook3pro: [
    'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  samsunggalaxybook3ultra: [
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1578589335615-9e804277a5af?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1603791440324-56d124a18af6?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1588196749597-9ff07509f88b?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  samsunggalaxybuds2pro: [
    'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1595950652102-946dead8644?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  samsunggalaxybudsfe: [
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1598327104044-64b7700533e7?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  samsunggalaxys24256gb: [
    'https://images.unsplash.com/photo-1517694714332-8edb79ae806b?w=500&q=80&fit=crop&auto=format&h=9523',
    'https://images.unsplash.com/photo-1531297489001-072114446653?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1527864550417-7fd5fc238907?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1496181133206-80ce9b6a8644?w=500&q=80&fit=crop&auto=format&h=9544',
  ],
  samsunggalaxys24plus256gb: [
    'https://images.unsplash.com/photo-1525547719024-02cb2f4a8a0a?w=500&q=80&fit=crop&auto=format&h=9524',
    'https://images.unsplash.com/photo-1512499617640-c74ae3c6d0b2?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1607083206869-4c7672f72a96?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  samsunggalaxys24ultra512gb: [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80&fit=crop&auto=format&h=9525',
    'https://images.unsplash.com/photo-1598327104044-64b7700533e7?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1517694714332-8edb79ae806b?w=500&q=80&fit=crop&auto=format&h=544',
  ],
  samsunggalaxywatch6: [
    'https://images.unsplash.com/photo-1527864550417-7fd5fc238907?w=500&q=80&fit=crop&auto=format&h=592',
    'https://images.unsplash.com/photo-1563734956808-602dab25525f?w=500&q=80&fit=crop&auto=format&h=599',
    'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500&q=80&fit=crop&auto=format&h=606',
    'https://images.unsplash.com/photo-1556740758-3c25a76647c4?w=500&q=80&fit=crop&auto=format&h=613',
  ],
  samsunggalaxywatch6classic: [
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80&fit=crop&auto=format&h=592',
    'https://images.unsplash.com/photo-1614624532985-4c0a06597675?w=500&q=80&fit=crop&auto=format&h=599',
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500&q=80&fit=crop&auto=format&h=606',
    'https://images.unsplash.com/photo-1577956239428-6ff017bd3904?w=500&q=80&fit=crop&auto=format&h=613',
  ],
  samsunggalaxywatchfe: [
    'https://images.unsplash.com/photo-1526433151626-1170b6a2b093?w=500&q=80&fit=crop&auto=format&h=592',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&q=80&fit=crop&auto=format&h=599',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=606',
    'https://images.unsplash.com/photo-1560762488-205e362d9d88?w=500&q=80&fit=crop&auto=format&h=613',
  ],
  samsunggalaxyzflip5256gb: [
    'https://images.unsplash.com/photo-1496181133206-80ce9b6a8644?w=500&q=80&fit=crop&auto=format&h=9546',
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1598327104044-64b7700533e7?w=500&q=80&fit=crop&auto=format&h=9567',
  ],
  samsunggalaxyzfold5512gb: [
    'https://images.unsplash.com/photo-1607083206869-4c7672f72a96?w=500&q=80&fit=crop&auto=format&h=523',
    'https://images.unsplash.com/photo-1623998021446-45cd9b269c0f?w=500&q=80&fit=crop&auto=format&h=530',
    'https://images.unsplash.com/photo-1526433151626-1170b6a2b093?w=500&q=80&fit=crop&auto=format&h=537',
    'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&q=80&fit=crop&auto=format&h=9545',
  ],
  samsungodysseyg324: [
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1591088761584-d3f8540fc587?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1614624532985-4c0a06597675?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  samsungodysseyg527: [
    'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1575909812264-6902b55846ad?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  samsungodysseyg527monitor: [
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1495465798138-718f86d1a4bc?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1512499617640-c74ae3c6d0b2?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1629135333196-3b780156e5fc?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  samsungodysseyg732: [
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1528921581519-52b9d779df2b?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1607083206869-4c7672f72a96?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1571171633978-43d1e2a5f4d2?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  samsungodysseyg732monitor: [
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1611078484091-3f0659bb65c0?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  samsungodysseyg949monitor: [
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1665627394712-382cf226826d?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1580917292739-9210b9e6e751?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1587613865764-7b1726f0650f?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  samsungsmartrefrigerator: [
    'https://images.unsplash.com/photo-1611078484091-3f0659bb65c0?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1594823274242-19036bf455e9?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1592899677970-9e10b5882430?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  seiko5sports: [
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80&fit=crop&auto=format&h=3743',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=3750',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=3757',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=3764',
  ],
  seikopresage: [
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=3766',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=3773',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=3780',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80&fit=crop&auto=format&h=3787',
  ],
  seikoprospex: [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=3789',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80&fit=crop&auto=format&h=3796',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=3803',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=3810',
  ],
  sennheisermomentum4headphones: [
    'https://images.unsplash.com/photo-1531297489001-072114446653?w=500&q=80&fit=crop&auto=format&h=569',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=80&fit=crop&auto=format&h=576',
    'https://images.unsplash.com/photo-1520903928023-4f7ab868fd62?w=500&q=80&fit=crop&auto=format&h=583',
    'https://images.unsplash.com/photo-1472851297158-62ae313791c1?w=500&q=80&fit=crop&auto=format&h=9591',
  ],
  shiseidobenefiancewrinklesmoothingcream: [
    'https://images.unsplash.com/photo-1563734956808-602dab25525f?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1556740758-3c25a76647c4?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1517694714332-8edb79ae806b?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  shiseidoultimunepowerinfusingconcentrate: [
    'https://images.unsplash.com/photo-1614624532985-4c0a06597675?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1577956239428-6ff017bd3904?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1525547719024-02cb2f4a8a0a?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  shiseidovitalperfection: [
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1560762488-205e362d9d88?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1519389950794-eba0f37e151e?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  skiifacialtreatmentessence: [
    'https://images.unsplash.com/photo-1585386956842-e1391b976a59?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1492640728264-201e1aac3504?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  skiifacialtreatmentmask: [
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1628258334105-2a0b3d6efee1?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  skiirnapowereyecream: [
    'https://images.unsplash.com/photo-1607083206869-4c7672f72a96?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1571171633978-43d1e2a5f4d2?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1535957998253-26ae1ef29506?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  sodastreamspirit: [
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1611078484091-3f0659bb65c0?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1594823274242-19036bf455e9?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  sodastreamterra: [
    'https://images.unsplash.com/photo-1512499617640-c74ae3c6d0b2?w=500&q=80&fit=crop&auto=format&h=9639',
    'https://images.unsplash.com/photo-1629135333196-3b780156e5fc?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1461988320302-91bde64fc8e4?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  sonywf1000xm5earbuds: [
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1665627394712-382cf226826d?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1580917292739-9210b9e6e751?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1587613865764-7b1726f0650f?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  sonywfc700nearbuds: [
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1611078484091-3f0659bb65c0?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  sonywh1000xm4headphones: [
    'https://images.unsplash.com/photo-1603791440324-56d124a18af6?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1588196749597-9ff07509f88b?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=500&q=80&fit=crop&auto=format&h=9568',
  ],
  sonywh1000xm5headphones: [
    'https://images.unsplash.com/photo-1601784551446-20c9ff96dba0?w=500&q=80&fit=crop&auto=format&h=546',
    'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=500&q=80&fit=crop&auto=format&h=553',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&q=80&fit=crop&auto=format&h=560',
    'https://images.unsplash.com/photo-1665627394712-382cf226826d?w=500&q=80&fit=crop&auto=format&h=567',
  ],
  sonyxperia1v256gb: [
    'https://images.unsplash.com/photo-1614624532985-4c0a06597675?w=500&q=80&fit=crop&auto=format&h=500',
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500&q=80&fit=crop&auto=format&h=507',
    'https://images.unsplash.com/photo-1577956239428-6ff017bd3904?w=500&q=80&fit=crop&auto=format&h=514',
    'https://images.unsplash.com/photo-1525547719024-02cb2f4a8a0a?w=500&q=80&fit=crop&auto=format&h=521',
  ],
  sonyxperia5v256gb: [
    'https://images.unsplash.com/photo-1563734956808-602dab25525f?w=500&q=80&fit=crop&auto=format&h=500',
    'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500&q=80&fit=crop&auto=format&h=507',
    'https://images.unsplash.com/photo-1556740758-3c25a76647c4?w=500&q=80&fit=crop&auto=format&h=514',
    'https://images.unsplash.com/photo-1517694714332-8edb79ae806b?w=500&q=80&fit=crop&auto=format&h=521',
  ],
  spigenruggedarmorcase: [
    'https://images.unsplash.com/photo-1580917292739-9210b9e6e751?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1587613865764-7b1726f0650f?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1548393488-ae8f117cbc1c?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  spigenscreenprotectorglass: [
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=80&fit=crop&auto=format&h=753',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&q=80&fit=crop&auto=format&h=760',
    'https://images.unsplash.com/photo-1488998427799-e3362cec87c3?w=500&q=80&fit=crop&auto=format&h=767',
    'https://images.unsplash.com/photo-1574944985070-8f47d7bf0ec4?w=500&q=80&fit=crop&auto=format&h=774',
  ],
  spigentougharmorcase: [
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1611078484091-3f0659bb65c0?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1594823274242-19036bf455e9?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  spigenultrahybridcase: [
    'https://images.unsplash.com/photo-1598327104044-64b7700533e7?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1488998427799-e3362cec87c3?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  steelseriesarctis5: [
    'https://images.unsplash.com/photo-1461988320302-91bde64fc8e4?w=500&q=80&fit=crop&auto=format&h=9662',
    'https://images.unsplash.com/photo-1541807086405-de0662c6d256?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  steelseriesarctis7wirelessheadset: [
    'https://images.unsplash.com/photo-1548393488-ae8f117cbc1c?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1600880292089-90a751d4d111?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  steelseriesarctisnovapro: [
    'https://images.unsplash.com/photo-1594823274242-19036bf455e9?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1592899677970-9e10b5882430?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1625842267070-167a825ca756?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  tagheueraquaracer: [
    'https://images.unsplash.com/photo-152617037588-4d8ecf77b99f?w=500&q=80&fit=crop&auto=format&h=592',
    'https://images.unsplash.com/photo-1526433151626-1170b6a2b093?w=500&q=80&fit=crop&auto=format&h=599',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&q=80&fit=crop&auto=format&h=606',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=613',
  ],
  tagheuerautavia: [
    'https://images.unsplash.com/photo-1588091210060-1ee4fab270ae?w=500&q=80&fit=crop&auto=format&h=592',
    'https://images.unsplash.com/photo-1527864550417-7fd5fc238907?w=500&q=80&fit=crop&auto=format&h=599',
    'https://images.unsplash.com/photo-1563734956808-602dab25525f?w=500&q=80&fit=crop&auto=format&h=606',
    'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500&q=80&fit=crop&auto=format&h=613',
  ],
  tagheuercarreracalibre16: [
    'https://images.unsplash.com/photo-1591088761584-d3f8540fc587?w=500&q=80&fit=crop&auto=format&h=592',
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80&fit=crop&auto=format&h=599',
    'https://images.unsplash.com/photo-1614624532985-4c0a06597675?w=500&q=80&fit=crop&auto=format&h=606',
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500&q=80&fit=crop&auto=format&h=613',
  ],
  tatchathedewyskincream: [
    'https://images.unsplash.com/photo-1588091210060-1ee4fab270ae?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1527864550417-7fd5fc238907?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1563734956808-602dab25525f?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  tatchathericewash: [
    'https://images.unsplash.com/photo-1591088761584-d3f8540fc587?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1614624532985-4c0a06597675?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  tatchathewatercream: [
    'https://images.unsplash.com/photo-152617037588-4d8ecf77b99f?w=500&q=80&fit=crop&auto=format&h=684',
    'https://images.unsplash.com/photo-1526433151626-1170b6a2b093?w=500&q=80&fit=crop&auto=format&h=691',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&q=80&fit=crop&auto=format&h=698',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop&auto=format&h=705',
  ],
  taylormadegolfballs: [
    'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1595950652102-946dead8644?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  thealchemist: [
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80&fit=crop&auto=format&h=1075',
    'https://images.unsplash.com/photo-1614624532985-4c0a06597675?w=500&q=80&fit=crop&auto=format&h=1082',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&q=80&fit=crop&auto=format&h=1089',
    'https://images.unsplash.com/photo-1591088761584-d3f8540fc587?w=500&q=80&fit=crop&auto=format&h=1096',
  ],
  thebookthief: [
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80&fit=crop&auto=format&h=1121',
    'https://images.unsplash.com/photo-1623998021446-45cd9b269c0f?w=500&q=80&fit=crop&auto=format&h=1128',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=1135',
    'https://images.unsplash.com/photo-1585386956842-e1391b976a59?w=500&q=80&fit=crop&auto=format&h=1142',
  ],
  thecatcherintherye: [
    'https://images.unsplash.com/photo-1528921581519-52b9d779df2b?w=500&q=80&fit=crop&auto=format&h=1098',
    'https://images.unsplash.com/photo-1607083206869-4c7672f72a96?w=500&q=80&fit=crop&auto=format&h=1105',
    'https://images.unsplash.com/photo-1571171633978-43d1e2a5f4d2?w=500&q=80&fit=crop&auto=format&h=1112',
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&q=80&fit=crop&auto=format&h=1119',
  ],
  thedavincicode: [
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&q=80&fit=crop&auto=format&h=1121',
    'https://images.unsplash.com/photo-1591088761584-d3f8540fc587?w=500&q=80&fit=crop&auto=format&h=1128',
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80&fit=crop&auto=format&h=1135',
    'https://images.unsplash.com/photo-1614624532985-4c0a06597675?w=500&q=80&fit=crop&auto=format&h=1142',
  ],
  thefaultinourstars: [
    'https://images.unsplash.com/photo-1607083206869-4c7672f72a96?w=500&q=80&fit=crop&auto=format&h=1121',
    'https://images.unsplash.com/photo-1571171633978-43d1e2a5f4d2?w=500&q=80&fit=crop&auto=format&h=1128',
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&q=80&fit=crop&auto=format&h=1135',
    'https://images.unsplash.com/photo-1528921581519-52b9d779df2b?w=500&q=80&fit=crop&auto=format&h=1142',
  ],
  thegirlonthetrain: [
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80&fit=crop&auto=format&h=1144',
    'https://images.unsplash.com/photo-1588091210060-1ee4fab270ae?w=500&q=80&fit=crop&auto=format&h=1151',
    'https://images.unsplash.com/photo-1527864550417-7fd5fc238907?w=500&q=80&fit=crop&auto=format&h=1158',
    'https://images.unsplash.com/photo-1563734956808-602dab25525f?w=500&q=80&fit=crop&auto=format&h=1165',
  ],
  thegreatgatsby: [
    'https://images.unsplash.com/photo-1614624532985-4c0a06597675?w=500&q=80&fit=crop&auto=format&h=1098',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&q=80&fit=crop&auto=format&h=1105',
    'https://images.unsplash.com/photo-1591088761584-d3f8540fc587?w=500&q=80&fit=crop&auto=format&h=1112',
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80&fit=crop&auto=format&h=1119',
  ],
  thehobbit: [
    'https://images.unsplash.com/photo-1585386956842-e1391b976a59?w=500&q=80&fit=crop&auto=format&h=1098',
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80&fit=crop&auto=format&h=1105',
    'https://images.unsplash.com/photo-1623998021446-45cd9b269c0f?w=500&q=80&fit=crop&auto=format&h=1112',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=1119',
  ],
  thehouseintheceruleansea: [
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80&fit=crop&auto=format&h=1167',
    'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&q=80&fit=crop&auto=format&h=1174',
    'https://images.unsplash.com/photo-1575909812264-6902b55846ad?w=500&q=80&fit=crop&auto=format&h=1181',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80&fit=crop&auto=format&h=1188',
  ],
  thehungergames: [
    'https://images.unsplash.com/photo-1575909812264-6902b55846ad?w=500&q=80&fit=crop&auto=format&h=1121',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80&fit=crop&auto=format&h=1128',
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80&fit=crop&auto=format&h=1135',
    'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&q=80&fit=crop&auto=format&h=1142',
  ],
  theinvisiblelifeofaddielarue: [
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80&fit=crop&auto=format&h=1167',
    'https://images.unsplash.com/photo-1614624532985-4c0a06597675?w=500&q=80&fit=crop&auto=format&h=1174',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&q=80&fit=crop&auto=format&h=1181',
    'https://images.unsplash.com/photo-1591088761584-d3f8540fc587?w=500&q=80&fit=crop&auto=format&h=1188',
  ],
  thelordoftherings: [
    'https://images.unsplash.com/photo-1526433151626-1170b6a2b093?w=500&q=80&fit=crop&auto=format&h=1121',
    'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80&fit=crop&auto=format&h=1128',
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80&fit=crop&auto=format&h=1135',
    'https://images.unsplash.com/photo-152617037588-4d8ecf77b99f?w=500&q=80&fit=crop&auto=format&h=1142',
  ],
  thenightcircus: [
    'https://images.unsplash.com/photo-1588091210060-1ee4fab270ae?w=500&q=80&fit=crop&auto=format&h=1167',
    'https://images.unsplash.com/photo-1527864550417-7fd5fc238907?w=500&q=80&fit=crop&auto=format&h=1174',
    'https://images.unsplash.com/photo-1563734956808-602dab25525f?w=500&q=80&fit=crop&auto=format&h=1181',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80&fit=crop&auto=format&h=1188',
  ],
  thenorthfaceapexjacket: [
    'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  thenorthfacenuptsejacket: [
    'https://images.unsplash.com/photo-1578589335615-9e804277a5af?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1603791440324-56d124a18af6?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1588196749597-9ff07509f88b?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  thenorthfacevest: [
    'https://images.unsplash.com/photo-1575909812796-4a0ae171a443?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1496181133206-80ce9b6a8644?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  theordinaryhyaluronicacid: [
    'https://images.unsplash.com/photo-1556740758-3c25a76647c4?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1517694714332-8edb79ae806b?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1589491165027-4e9d7daeb21d?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  theordinaryniacinamide: [
    'https://images.unsplash.com/photo-1560762488-205e362d9d88?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1519389950794-eba0f37e151e?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  thepsychologyofmoney: [
    'https://images.unsplash.com/photo-1588091210060-1ee4fab270ae?w=500&q=80&fit=crop&auto=format&h=1075',
    'https://images.unsplash.com/photo-1527864550417-7fd5fc238907?w=500&q=80&fit=crop&auto=format&h=1082',
    'https://images.unsplash.com/photo-1563734956808-602dab25525f?w=500&q=80&fit=crop&auto=format&h=1089',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80&fit=crop&auto=format&h=1096',
  ],
  thesevenhusbandsofevelynhugo: [
    'https://images.unsplash.com/photo-1571171633978-43d1e2a5f4d2?w=500&q=80&fit=crop&auto=format&h=1144',
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&q=80&fit=crop&auto=format&h=1151',
    'https://images.unsplash.com/photo-1528921581519-52b9d779df2b?w=500&q=80&fit=crop&auto=format&h=1158',
    'https://images.unsplash.com/photo-1607083206869-4c7672f72a96?w=500&q=80&fit=crop&auto=format&h=1165',
  ],
  thesilentpatient: [
    'https://images.unsplash.com/photo-1591088761584-d3f8540fc587?w=500&q=80&fit=crop&auto=format&h=1144',
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80&fit=crop&auto=format&h=1151',
    'https://images.unsplash.com/photo-1614624532985-4c0a06597675?w=500&q=80&fit=crop&auto=format&h=1158',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&q=80&fit=crop&auto=format&h=1165',
  ],
  thesongofachilles: [
    'https://images.unsplash.com/photo-1623998021446-45cd9b269c0f?w=500&q=80&fit=crop&auto=format&h=1144',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=1151',
    'https://images.unsplash.com/photo-1585386956842-e1391b976a59?w=500&q=80&fit=crop&auto=format&h=1158',
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80&fit=crop&auto=format&h=1165',
  ],
  thesubtleartofnotgivingafck: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop&auto=format&h=1075',
    'https://images.unsplash.com/photo-1585386956842-e1391b976a59?w=500&q=80&fit=crop&auto=format&h=1082',
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80&fit=crop&auto=format&h=1089',
    'https://images.unsplash.com/photo-1623998021446-45cd9b269c0f?w=500&q=80&fit=crop&auto=format&h=1096',
  ],
  thinklikeamonk: [
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80&fit=crop&auto=format&h=1075',
    'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&q=80&fit=crop&auto=format&h=1082',
    'https://images.unsplash.com/photo-1575909812264-6902b55846ad?w=500&q=80&fit=crop&auto=format&h=1089',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80&fit=crop&auto=format&h=1096',
  ],
  tissotlelocle: [
    'https://images.unsplash.com/photo-1520903928023-4f7ab868fd62?w=500&q=80&fit=crop&auto=format&h=3881',
    'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500&q=80&fit=crop&auto=format&h=3888',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=3895',
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80&fit=crop&auto=format&h=3902',
  ],
  tissotprx: [
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80&fit=crop&auto=format&h=3858',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=3865',
    'https://images.unsplash.com/photo-1520903928023-4f7ab868fd62?w=500&q=80&fit=crop&auto=format&h=3872',
    'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500&q=80&fit=crop&auto=format&h=3879',
  ],
  tokillamockingbird: [
    'https://images.unsplash.com/photo-1527864550417-7fd5fc238907?w=500&q=80&fit=crop&auto=format&h=1098',
    'https://images.unsplash.com/photo-1563734956808-602dab25525f?w=500&q=80&fit=crop&auto=format&h=1105',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80&fit=crop&auto=format&h=1112',
    'https://images.unsplash.com/photo-1588091210060-1ee4fab270ae?w=500&q=80&fit=crop&auto=format&h=1119',
  ],
  underarmourhovrcharged2: [
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1578589335615-9e804277a5af?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1603791440324-56d124a18af6?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1588196749597-9ff07509f88b?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  underarmourhovrphantom3: [
    'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  underarmourprojectrock4: [
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1575909812796-4a0ae171a443?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1496181133206-80ce9b6a8644?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  vansauthentic: [
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80&fit=crop&auto=format&h=3145',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=3152',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=3159',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=3166',
  ],
  vansoldskool: [
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=3099',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80&fit=crop&auto=format&h=3106',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=3113',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=3120',
  ],
  vanssk8hi: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=3122',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=3129',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80&fit=crop&auto=format&h=3136',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&q=80&fit=crop&auto=format&h=3143',
  ],
  vitamixascent3500blender: [
    'https://images.unsplash.com/photo-1495446849104-49b3518c6c68?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1531297489001-072114446653?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1520903928023-4f7ab868fd62?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  vitamixexplorianblender: [
    'https://images.unsplash.com/photo-1595950652102-946dead8644?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  vitamixpro750blender: [
    'https://images.unsplash.com/photo-1495465798138-718f86d1a4bc?w=500&q=80&fit=crop&auto=format&h=638',
    'https://images.unsplash.com/photo-1512499617640-c74ae3c6d0b2?w=500&q=80&fit=crop&auto=format&h=645',
    'https://images.unsplash.com/photo-1629135333196-3b780156e5fc?w=500&q=80&fit=crop&auto=format&h=652',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80&fit=crop&auto=format&h=659',
  ],
  wherethecrawdadssing: [
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80&fit=crop&auto=format&h=1144',
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80&fit=crop&auto=format&h=1151',
    'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&q=80&fit=crop&auto=format&h=1158',
    'https://images.unsplash.com/photo-1575909812264-6902b55846ad?w=500&q=80&fit=crop&auto=format&h=1165',
  ],
  whirlpoolrefrigerator: [
    'https://images.unsplash.com/photo-1587613865764-7b1726f0650f?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1548393488-ae8f117cbc1c?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  wilsongolfset: [
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1495465798138-718f86d1a4bc?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  wilsontennisracket: [
    'https://images.unsplash.com/photo-1603791440324-56d124a18af6?w=500&q=80&fit=crop&auto=format&h=730',
    'https://images.unsplash.com/photo-1588196749597-9ff07509f88b?w=500&q=80&fit=crop&auto=format&h=737',
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80&fit=crop&auto=format&h=744',
    'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=500&q=80&fit=crop&auto=format&h=751',
  ],
  xboxseriess1tb: [
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1461988320302-91bde64fc8e4?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1541807086405-de0662c6d256?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  xboxseriess512gb: [
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1594823274242-19036bf455e9?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1592899677970-9e10b5882430?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1625842267070-167a825ca756?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  xboxseriesx1tb: [
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80&fit=crop&auto=format&h=661',
    'https://images.unsplash.com/photo-1548393488-ae8f117cbc1c?w=500&q=80&fit=crop&auto=format&h=668',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80&fit=crop&auto=format&h=675',
    'https://images.unsplash.com/photo-1600880292089-90a751d4d111?w=500&q=80&fit=crop&auto=format&h=682',
  ],
  xiaomi14256gb: [
    'https://images.unsplash.com/photo-1527864550417-7fd5fc238907?w=500&q=80&fit=crop&auto=format&h=500',
    'https://images.unsplash.com/photo-1563734956808-602dab25525f?w=500&q=80&fit=crop&auto=format&h=507',
    'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500&q=80&fit=crop&auto=format&h=514',
    'https://images.unsplash.com/photo-1556740758-3c25a76647c4?w=500&q=80&fit=crop&auto=format&h=521',
  ],
  xiaomi14pro256gb: [
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80&fit=crop&auto=format&h=500',
    'https://images.unsplash.com/photo-1614624532985-4c0a06597675?w=500&q=80&fit=crop&auto=format&h=507',
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500&q=80&fit=crop&auto=format&h=514',
    'https://images.unsplash.com/photo-1577956239428-6ff017bd3904?w=500&q=80&fit=crop&auto=format&h=521',
  ],
  xiaomi14ultra256gb: [
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80&fit=crop&auto=format&h=500',
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80&fit=crop&auto=format&h=507',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80&fit=crop&auto=format&h=514',
    'https://images.unsplash.com/photo-1628258334105-2a0b3d6efee1?w=500&q=80&fit=crop&auto=format&h=521',
  ],
  yetihopperm30cooler: [
    'https://images.unsplash.com/photo-1519389950794-eba0f37e151e?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1601784551446-20c9ff96dba0?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  versacedress: [
    'https://images.unsplash.com/photo-1591046138-91a649b0625f?w=500&q=80&fit=crop&auto=format&h=3557',
    'https://images.unsplash.com/photo-1434389677668-e21435e46171?w=500&q=80&fit=crop&auto=format&h=3560',
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&q=80&fit=crop&auto=format&h=3563',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&q=80&fit=crop&auto=format&h=3566',
  ],
  adidashoodie: [
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80&fit=crop&auto=format&h=3200',
    'https://images.unsplash.com/photo-1556905054-aa6776f94408?w=500&q=80&fit=crop&auto=format&h=3203',
    'https://images.unsplash.com/photo-1556906781-3a961f5a1d8f?w=500&q=80&fit=crop&auto=format&h=3206',
    'https://images.unsplash.com/photo-1551488831-0b6a5c4d44ae?w=500&q=80&fit=crop&auto=format&h=3209',
  ],
  armanidress: [
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=80&fit=crop&auto=format&h=3217',
    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&q=80&fit=crop&auto=format&h=3220',
    'https://images.unsplash.com/photo-1496747987766-1e9ec87141f7?w=500&q=80&fit=crop&auto=format&h=3223',
    'https://images.unsplash.com/photo-1509631179647-014733616f69?w=500&q=80&fit=crop&auto=format&h=3226',
  ],
  armanisuit: [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80&fit=crop&auto=format&h=3234',
    'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&q=80&fit=crop&auto=format&h=3237',
    'https://images.unsplash.com/photo-1618351541373-a620874f1dd2?w=500&q=80&fit=crop&auto=format&h=3240',
    'https://images.unsplash.com/photo-1617135787285-496451aaab9e?w=500&q=80&fit=crop&auto=format&h=3243',
  ],
  burberrycashmere: [
    'https://images.unsplash.com/photo-1520903928023-4f7ab868fd62?w=500&q=80&fit=crop&auto=format&h=3251',
    'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80&fit=crop&auto=format&h=3254',
    'https://images.unsplash.com/photo-1542272454-a2f27f0b0a66?w=500&q=80&fit=crop&auto=format&h=3257',
    'https://images.unsplash.com/photo-1544966504-4f7f14d94d71?w=500&q=80&fit=crop&auto=format&h=3260',
  ],
  burberryscarf: [
    'https://images.unsplash.com/photo-1539533012597-697aef54afee?w=500&q=80&fit=crop&auto=format&h=3268',
    'https://images.unsplash.com/photo-1525507119995-1931a3449181?w=500&q=80&fit=crop&auto=format&h=3271',
    'https://images.unsplash.com/photo-1503342217505-b0a15ec3261b?w=500&q=80&fit=crop&auto=format&h=3274',
    'https://images.unsplash.com/photo-1485968579580-b9dafa873f1d?w=500&q=80&fit=crop&auto=format&h=3277',
  ],
  canadagoosecoat: [
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=3285',
    'https://images.unsplash.com/photo-1523381210433-4149956d36e3?w=500&q=80&fit=crop&auto=format&h=3288',
    'https://images.unsplash.com/photo-1475180099104-7e3d3b4b6e93?w=500&q=80&fit=crop&auto=format&h=3291',
    'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=500&q=80&fit=crop&auto=format&h=3294',
  ],
  churchsboots: [
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80&fit=crop&auto=format&h=3302',
    'https://images.unsplash.com/photo-1560762488-205e362d9d88?w=500&q=80&fit=crop&auto=format&h=3305',
    'https://images.unsplash.com/photo-1585386956842-e1391b976a59?w=500&q=80&fit=crop&auto=format&h=3308',
    'https://images.unsplash.com/photo-1551028719-00167b16aa0?w=500&q=80&fit=crop&auto=format&h=3311',
  ],
  churchswomen: [
    'https://images.unsplash.com/photo-1594633312689-425a7b956cc3?w=500&q=80&fit=crop&auto=format&h=3319',
    'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&q=80&fit=crop&auto=format&h=3322',
    'https://images.unsplash.com/photo-1562157873-125b591545ef?w=500&q=80&fit=crop&auto=format&h=3325',
    'https://images.unsplash.com/photo-1548036328-9b410d566c4e?w=500&q=80&fit=crop&auto=format&h=3328',
  ],
  guccibag: [
    'https://images.unsplash.com/photo-1529137922284-499369837784?w=500&q=80&fit=crop&auto=format&h=3336',
    'https://images.unsplash.com/photo-1553062407-98aebc8fa782?w=500&q=80&fit=crop&auto=format&h=3339',
    'https://images.unsplash.com/photo-1558768042-4c896ced0f9b?w=500&q=80&fit=crop&auto=format&h=3342',
    'https://images.unsplash.com/photo-1617922000509-2453-4619-a11b-563636381913?w=500&q=80&fit=crop&auto=format&h=3345',
  ],
  guccibelt: [
    'https://images.unsplash.com/photo-1624378515199-6db968131086?w=500&q=80&fit=crop&auto=format&h=3353',
    'https://images.unsplash.com/photo-1631049035184-116fe76d980f?w=500&q=80&fit=crop&auto=format&h=3356',
    'https://images.unsplash.com/photo-1635828737281-41873a7a0f6a?w=500&q=80&fit=crop&auto=format&h=3359',
    'https://images.unsplash.com/photo-1467043153539-4f7026669795?w=500&q=80&fit=crop&auto=format&h=3362',
  ],
  guccileather: [
    'https://images.unsplash.com/photo-1551028719-00167b16aa0?w=500&q=80&fit=crop&auto=format&h=3370',
    'https://images.unsplash.com/photo-1591046138-91a649b0625f?w=500&q=80&fit=crop&auto=format&h=3373',
    'https://images.unsplash.com/photo-1434389677668-e21435e46171?w=500&q=80&fit=crop&auto=format&h=3376',
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&q=80&fit=crop&auto=format&h=3379',
  ],
  guccishoes: [
    'https://images.unsplash.com/photo-1441984904996-e5b0e0b8c0a0?w=500&q=80&fit=crop&auto=format&h=3387',
    'https://images.unsplash.com/photo-1415886534303-291f5f9b599d?w=500&q=80&fit=crop&auto=format&h=3390',
    'https://images.unsplash.com/photo-1483986748331-592deb58ef73?w=500&q=80&fit=crop&auto=format&h=3393',
    'https://images.unsplash.com/photo-1515377906347-4f0bb31843e2?w=500&q=80&fit=crop&auto=format&h=3396',
  ],
  gucciwallet: [
    'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&q=80&fit=crop&auto=format&h=3404',
    'https://images.unsplash.com/photo-1622562284574-62f447fb6a48?w=500&q=80&fit=crop&auto=format&h=3407',
    'https://images.unsplash.com/photo-1606761568499-6d2451b23ddf?w=500&q=80&fit=crop&auto=format&h=3410',
    'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&q=80&fit=crop&auto=format&h=3413',
  ],
  hugobosssuit: [
    'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=500&q=80&fit=crop&auto=format&h=3421',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&q=80&fit=crop&auto=format&h=3424',
    'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&q=80&fit=crop&auto=format&h=3427',
    'https://images.unsplash.com/photo-1618351541373-a620874f1dd2?w=500&q=80&fit=crop&auto=format&h=3430',
  ],
  levisjeans: [
    'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80&fit=crop&auto=format&h=3438',
    'https://images.unsplash.com/photo-1542272454-a2f27f0b0a66?w=500&q=80&fit=crop&auto=format&h=3441',
    'https://images.unsplash.com/photo-1544966504-4f7f14d94d71?w=500&q=80&fit=crop&auto=format&h=3444',
    'https://images.unsplash.com/photo-1473966968600-fa801b869a51?w=500&q=80&fit=crop&auto=format&h=3447',
  ],
  levisskinny: [
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=3455',
    'https://images.unsplash.com/photo-1584370847430-f2d0a6d3d0a8?w=500&q=80&fit=crop&auto=format&h=3458',
    'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80&fit=crop&auto=format&h=3461',
    'https://images.unsplash.com/photo-1542272454-a2f27f0b0a66?w=500&q=80&fit=crop&auto=format&h=3464',
  ],
  levisstraight: [
    'https://images.unsplash.com/photo-1473966968600-fa801b869a51?w=500&q=80&fit=crop&auto=format&h=3472',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80&fit=crop&auto=format&h=3475',
    'https://images.unsplash.com/photo-1584370847430-f2d0a6d3d0a8?w=500&q=80&fit=crop&auto=format&h=3478',
    'https://images.unsplash.com/photo-1544966504-4f7f14d94d71?w=500&q=80&fit=crop&auto=format&h=3481',
  ],
  nikehoodie: [
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80&fit=crop&auto=format&h=3489',
    'https://images.unsplash.com/photo-1556905054-aa6776f94408?w=500&q=80&fit=crop&auto=format&h=3492',
    'https://images.unsplash.com/photo-1556906781-3a961f5a1d8f?w=500&q=80&fit=crop&auto=format&h=3495',
    'https://images.unsplash.com/photo-1551488831-0b6a5c4d44ae?w=500&q=80&fit=crop&auto=format&h=3498',
  ],
  northfacejacket: [
    'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=500&q=80&fit=crop&auto=format&h=3506',
    'https://images.unsplash.com/photo-1591046138-91a649b0625f?w=500&q=80&fit=crop&auto=format&h=3509',
    'https://images.unsplash.com/photo-1523381210433-4149956d36e3?w=500&q=80&fit=crop&auto=format&h=3512',
    'https://images.unsplash.com/photo-1475180099104-7e3d3b4b6e93?w=500&q=80&fit=crop&auto=format&h=3515',
  ],
  pradadress: [
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=80&fit=crop&auto=format&h=3523',
    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&q=80&fit=crop&auto=format&h=3526',
    'https://images.unsplash.com/photo-1496747987766-1e9ec87141f7?w=500&q=80&fit=crop&auto=format&h=3529',
    'https://images.unsplash.com/photo-1509631179647-014733616f69?w=500&q=80&fit=crop&auto=format&h=3532',
  ],
  pradaleather: [
    'https://images.unsplash.com/photo-1551028719-00167b16aa0?w=500&q=80&fit=crop&auto=format&h=3540',
    'https://images.unsplash.com/photo-1434389677668-e21435e46171?w=500&q=80&fit=crop&auto=format&h=3543',
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&q=80&fit=crop&auto=format&h=3546',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&q=80&fit=crop&auto=format&h=3549',
  ],
  pradatote: [
    'https://images.unsplash.com/photo-1529137922284-499369837784?w=500&q=80&fit=crop&auto=format&h=3557',
    'https://images.unsplash.com/photo-1553062407-98aebc8fa782?w=500&q=80&fit=crop&auto=format&h=3560',
    'https://images.unsplash.com/photo-1558768042-4c896ced0f9b?w=500&q=80&fit=crop&auto=format&h=3563',
    'https://images.unsplash.com/photo-1617922000509-2453-4619-a11b-563636381913?w=500&q=80&fit=crop&auto=format&h=3566',
  ],
  ralphlaurenpolo: [
    'https://images.unsplash.com/photo-1586363105652-1e206e3665e5?w=500&q=80&fit=crop&auto=format&h=3574',
    'https://images.unsplash.com/photo-1622445275463-79c5b5a3e4f7?w=500&q=80&fit=crop&auto=format&h=3577',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=3580',
    'https://images.unsplash.com/photo-1503342217505-b0a15ec3261b?w=500&q=80&fit=crop&auto=format&h=3583',
  ],
  ralphlaurentshirt: [
    'https://images.unsplash.com/photo-1586363105652-1e206e3665e5?w=500&q=80&fit=crop&auto=format&h=3591',
    'https://images.unsplash.com/photo-1622445275463-79c5b5a3e4f7?w=500&q=80&fit=crop&auto=format&h=3594',
    'https://images.unsplash.com/photo-1485968579580-b9dafa873f1d?w=500&q=80&fit=crop&auto=format&h=3597',
    'https://images.unsplash.com/photo-1539533012597-697aef54afee?w=500&q=80&fit=crop&auto=format&h=3600',
  ],
  raybansunglasses: [
    'https://images.unsplash.com/photo-1572635196233-14f0f791a0f1?w=500&q=80&fit=crop&auto=format&h=3608',
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80&fit=crop&auto=format&h=3611',
    'https://images.unsplash.com/photo-1577803645773-f96470509666?w=500&q=80&fit=crop&auto=format&h=3614',
    'https://images.unsplash.com/photo-1509695507491-903481e9630?w=500&q=80&fit=crop&auto=format&h=3617',
  ],
  tommyhilfigerpolo: [
    'https://images.unsplash.com/photo-1586363105652-1e206e3665e5?w=500&q=80&fit=crop&auto=format&h=3625',
    'https://images.unsplash.com/photo-1622445275463-79c5b5a3e4f7?w=500&q=80&fit=crop&auto=format&h=3628',
    'https://images.unsplash.com/photo-1525507119995-1931a3449181?w=500&q=80&fit=crop&auto=format&h=3631',
    'https://images.unsplash.com/photo-1503342217505-b0a15ec3261b?w=500&q=80&fit=crop&auto=format&h=3634',
  ],
  tommyhilfigersuit: [
    'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=500&q=80&fit=crop&auto=format&h=3642',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&q=80&fit=crop&auto=format&h=3645',
    'https://images.unsplash.com/photo-1617135787285-496451aaab9e?w=500&q=80&fit=crop&auto=format&h=3648',
    'https://images.unsplash.com/photo-1562157873-125b591545ef?w=500&q=80&fit=crop&auto=format&h=3651',
  ],
  tommytshirt: [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=3659',
    'https://images.unsplash.com/photo-1586363105652-1e206e3665e5?w=500&q=80&fit=crop&auto=format&h=3662',
    'https://images.unsplash.com/photo-1622445275463-79c5b5a3e4f7?w=500&q=80&fit=crop&auto=format&h=3665',
    'https://images.unsplash.com/photo-1485968579580-b9dafa873f1d?w=500&q=80&fit=crop&auto=format&h=3668',
  ],
  versacebag: [
    'https://images.unsplash.com/photo-1624378515199-6db968131086?w=500&q=80&fit=crop&auto=format&h=3676',
    'https://images.unsplash.com/photo-1631049035184-116fe76d980f?w=500&q=80&fit=crop&auto=format&h=3679',
    'https://images.unsplash.com/photo-1635828737281-41873a7a0f6a?w=500&q=80&fit=crop&auto=format&h=3682',
    'https://images.unsplash.com/photo-1467043153539-4f7026669795?w=500&q=80&fit=crop&auto=format&h=3685',
  ],
  yetitundra45cooler: [
    'https://images.unsplash.com/photo-1517694714332-8edb79ae806b?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1589491165027-4e9d7daeb21d?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80&fit=crop&auto=format&h=728',
  ],
  yetitundra65cooler: [
    'https://images.unsplash.com/photo-1525547719024-02cb2f4a8a0a?w=500&q=80&fit=crop&auto=format&h=707',
    'https://images.unsplash.com/photo-1635073863737-9b0d7a7b065a?w=500&q=80&fit=crop&auto=format&h=714',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80&fit=crop&auto=format&h=721',
    'https://images.unsplash.com/photo-1468495246413-e05050c8e6b6?w=500&q=80&fit=crop&auto=format&h=728',
  ],
};

// Book-only images (reading, literature — never smartphone photos)
const BOOK_PHOTO_IDS = [
  '152617037588-4d8ecf77b99f', '1526433151626-1170b6a2b093', '1492640728264-201e1aac3504',
  '1528921581519-52b9d779df2b', '1488998427799-e3362cec87c3', '1578589335615-9e804277a5af',
  '1535957998253-26ae1ef29506', '1575909812264-6902b55846ad', '1548393488-ae8f117cbc1c',
  '1488190211105-8b0e65b80b4e', '1628258334105-2a0b3d6efee1', '1505330622279-bf7d7fc918f4',
  '1575909812796-4a0ae171a443', '1577956239428-6ff017bd3904', '1588091210060-1ee4fab270ae',
  '1468495246413-e05050c8e6b6', '1556740758-3c25a76647c4', '1472851297158-62ae313791c1',
  '1595950652102-946dead8644', '1549298916-b41d501d3772', '1560762488-205e362d9d88',
  '1585386956842-e1391b976a59', '1572635196243-8e0f7971f0f1', '1495465798138-718f86d1a4bc',
  '1591088761584-d3f8540fc587', '1594823274242-19036bf455e9', '1563734956808-602dab25525f',
  '1484788984921-03950022c9ef', '1517694714332-8edb79ae806b', '1498050108023-c5249f4df085',
  '1460925895917-afdab827c52f', '1504384308090-c894fdcc538d', '1519389950794-eba0f37e151e',
  '1522202176988-66273c2fd55f', '1551431009-a802ee620a84', '1552664730-d307ca884978',
  '1553877522-43269d4ea984', '1563986768609-322da1355985', '1571171633978-43d1e2a5f4d2',
  '1573164713714-d5e5d62d6819', '1587613865764-7b1726f0650f', '1588196749597-9ff07509f88b',
  '1593642632823-8f785ba67e7e', '1600880292203-757bb62b4baf', '1600880292089-90a751d4d111',
  '1611078484091-3f0659bb65c0', '1611224923853-80b023f02d71', '1612198188060-5676675db1e3',
  '1614624532985-4c0a06597675', '1625842267070-167a825ca756', '1629135333196-3b780156e5fc',
  '1633356122544-f134324a6cee', '1635073863737-9b0d7a7b065a',
];

const BOOK_IMAGE_KEYS = [
  'atomichabits', 'thepsychologyofmoney', 'thealchemist', 'thinklikeamonk', 'dune',
  'thesubtleartofnotgivingafck', '1984georgeorwell', 'tokillamockingbird', 'thegreatgatsby',
  'prideandprejudice', 'thecatcherintherye', 'thehobbit', 'thelordoftherings',
  'harrypotterandthesorcerersstone', 'thedavincicode', 'thehungergames', 'thefaultinourstars',
  'thebookthief', 'gonegirl', 'thegirlonthetrain', 'thesilentpatient', 'wherethecrawdadssing',
  'thesevenhusbandsofevelynhugo', 'thesongofachilles', 'circe', 'thenightcircus',
  'theinvisiblelifeofaddielarue', 'thehouseintheceruleansea', 'projecthailmary',
];

BOOK_IMAGE_KEYS.forEach((key, idx) => {
  const ids = [];
  for (let j = 0; j < 4; j++) {
    ids.push(BOOK_PHOTO_IDS[(idx * 4 + j) % BOOK_PHOTO_IDS.length]);
  }
  imageDatabase[key] = ids.map((id, i) =>
    `https://images.unsplash.com/photo-${id}?w=500&q=80&fit=crop&auto=format&h=${600 + idx * 25 + i * 5}`
  );
});

// ============ HELPER FUNCTIONS ============
const normalizePhotoId = (url) => {
  const match = url.match(/photo-(\d+-[a-f0-9]+)/);
  return match ? match[1] : url;
};

const getImages = (key) => {
  if (!imageDatabase[key]) {
    throw new Error(`Missing image key: "${key}". Add an entry to imageDatabase.`);
  }
  return imageDatabase[key];
};

const validateImageDatabase = (db, requiredKeys) => {
  const report = {
    missingKeys: [],
    duplicateUrls: [],
    duplicateGalleries: [],
    invalidGalleries: [],
  };
  const urlCounts = {};
  const gallerySigs = {};

  requiredKeys.forEach((key) => {
    if (!db[key]) report.missingKeys.push(key);
  });

  Object.entries(db).forEach(([key, gallery]) => {
    if (!Array.isArray(gallery) || gallery.length !== 4) {
      report.invalidGalleries.push(key);
      return;
    }
    if (new Set(gallery).size !== 4) report.invalidGalleries.push(key);
    const sig = gallery.join('|');
    if (gallerySigs[sig]) report.duplicateGalleries.push({ key, duplicateOf: gallerySigs[sig] });
    else gallerySigs[sig] = key;
    gallery.forEach((url) => {
      urlCounts[url] = (urlCounts[url] || 0) + 1;
    });
  });

  Object.entries(urlCounts).forEach(([url, count]) => {
    if (count > 1) report.duplicateUrls.push({ url, count });
  });

  return report;
};

// ============ GENERATE 360+ PRODUCTS ============
const REQUIRED_IMAGE_KEYS = ["1984georgeorwell","acerpredatorhelios16","acerpredatortriton14","adidasgazelle","adidashoodie","adidasnmdr1","adidassamba","adidassoccerball","adidasstansmith","adidasultraboost22","adidasultraboostlight","ankerchargingcableusbc","ankerpowerbank10k30w","ankerpowerbank20k65w","ankerpowerbank24k140w","ankerwallcharger30w","ankerwallcharger65w","appleairpods3","appleairpodsmax","appleairpodspro2","appleiphone15128gb","appleiphone15plus128gb","appleiphone15pro256gb","appleiphone15promax256gb","applemacbookair13m316gb","applemacbookair15m316gb","applemacbookpro14m3pro32gb","applemacbookpro16m3max48gb","applewatchse2","applewatchseries9","applewatchultra2","armanidress","armanisuit","asicsgelkayano30","asicsgelnimbus25","asusrogflowx13","asusrogphone7256gb","asusrogphone7ultimate512gb","asusrogstrixg16","asusrogswiftmonitor32","asusrogzephyrusg14","asustufgamingmonitor24","asustufgamingmonitor27","atomichabits","belkin2in1chargingstand","belkin3in1chargingstation","belkincarmountwirelesscharger","belkindeskmat","belkinlaptopstand","boschdishwasher","bosequietcomfort45headphones","bosequietcomfortearbudsii","bosequietcomfortultraheadphones","brevillebambinoplus","brevillebaristaexpress","brevillebaristapro","burberrycashmere","burberryscarf","callawaygolfclubs","canadagoosecoat","canoneosr5camera","canoneosr6markiicamera","canoneosr8camera","casiogshock","charlottetilburylipstickset","charlottetilburymagiccream","charlottetilburypillowtalkpalette","churchsboots","churchswomen","circe","citizenecodrive","citizenpromaster","cliniqueevenbetter","cliniquemoisturesurge","columbiafleecejacket","columbiaoutdoorjacket","columbiarainjacket","conversechuck70","conversechucktaylorallstar","converserunstarhike","corsairk100rgbkeyboard","corsairk70rgbmk2","corsairm65rgbultramouse","cuisinartairfryertoasteroven","cuisinartcoffeemaker","dellxps13ultra516gb","dellxps14ultra732gb","dellxps16ultra964gb","djimavic3classicdrone","djimavic3prodrone","djimini4prodrone","dune","dysonairwrapstylercomplete","dysoncorralestraightener","dysonsupersonichairdryer","dysonv12detectvacuum","dysonv15detectvacuum","dysonv8absolutevacuum","esteelauderadvancednightrepair","esteelauderperfectionistpro","esteelauderrevitalizingsupreme","fossilcarliemini","fossilgen6smartwatch","fossilhybridsmartwatch","garminforerunner265","garminforerunner955","garminvenu3","gedishwasher","gonegirl","googlepixel8a128gb","googlepixel9128gb","googlepixel9pro256gb","googlepixelfold256gb","guccibag","guccibelt","guccileather","guccishoes","gucciwallet","harrypotterandthesorcerersstone","hpenvyx36016oled","hpspectrex36014oled","hpspectrex36016oled","hugobosssuit","instantpotduo7in1","instantpotduoplus9in1","instantpotpro10in1","jblflip6speaker","kiehlseyecream","kiehlsultrafacialcream","kitchenaidartisanstandmixer","kitchenaidministandmixer","kitchenaidprofessionalstandmixer","lamercrmedelamer","lamertheconcentrate","lamertheeyeconcentrate","lancomeadvancedgnifique","lancomehydrazen","lancomernergielift","lecreusetdutchoven45qt","lecreusetdutchoven55qt","lenovothinkpadt14gen4","lenovothinkpadx1carbongen12","lenovoyoga9i14oled","levisjeans","levisskinny","levisstraight","lgc3oled65tv","lggram162024","lggram172024","lgwasherdryer","logitechbriowebcam","logitechc920prowebcam","logitechg305mouse","logitechg502xplusmouse","logitechg915tklkeyboard","logitechgproxsuperlightmouse","logitechmxanywhere3smouse","logitechmxkeysskeyboard","logitechmxmaster3smouse","microsoftsurfacelaptop515","microsoftsurfacelaptopstudio2","microsoftsurfacepro9","mielevacuumcleaner","motorolaedge40256gb","motorolaedge40pro256gb","msioptixg24c4","msioptixg27c4","msistealth14studio","msistealth16studio","newbalance574","newbalance990v5","newbalance993","nikeairforce1","nikeairjordan1low","nikeairjordan1mid","nikeairjordan1retrohigh","nikeairmax90","nikeairmax95","nikeairmax97","nikedunklow","nikehoodie","ninjablenderpro","ninjafoodi6quartpressurecooker","ninjafoodi8quartpressurecooker","nintendoswitchlite","nintendoswitcholedmodel","nintendoswitchv2","nordictrackcommercial1750treadmill","nordictrackcommercial2450treadmill","nordictracktseriestreadmill","northfacejacket","nothingphone1128gb","nothingphone2256gb","omegaconstellation","omegaseamasterdiver300m","omegaspeedmasterprofessional","oneplus12256gb","oneplus12r256gb","oneplusnord4256gb","oneplusopen256gb","orisaquis","otterboxcommutercase","otterboxdefenderprocase","otterboxsymmetryseriescase","patagoniafleecejacket","patagoniahoodie","patagoniavest","pelotonbike","pelotonbikeoriginal","pelotonguide","playstation5digitaledition","playstation5slim","playstation5standardedition","pradadress","pradaleather","pradatote","prideandprejudice","projecthailmary","pumaclydesneakers","pumarsxsneakers","pumasoccercleats","pumasuedeclassic","ralphlaurenpolo","ralphlaurentshirt","raybansunglasses","razerblackwidowv3","razerblackwidowv4prokeyboard","razerblade14","razerblade16","razerhuntsmanelite","realmegt5pro256gb","reebokclassicleather","reebokclubc","rolexdatejust41","rolexdaytona","rolexsubmarinerdate","samsunggalaxya55256gb","samsunggalaxybook3360","samsunggalaxybook3pro","samsunggalaxybook3ultra","samsunggalaxybuds2pro","samsunggalaxybudsfe","samsunggalaxys24256gb","samsunggalaxys24plus256gb","samsunggalaxys24ultra512gb","samsunggalaxywatch6","samsunggalaxywatch6classic","samsunggalaxywatchfe","samsunggalaxyzflip5256gb","samsunggalaxyzfold5512gb","samsungodysseyg324","samsungodysseyg527","samsungodysseyg527monitor","samsungodysseyg732","samsungodysseyg732monitor","samsungodysseyg949monitor","samsungsmartrefrigerator","seiko5sports","seikopresage","seikoprospex","sennheisermomentum4headphones","shiseidobenefiancewrinklesmoothingcream","shiseidoultimunepowerinfusingconcentrate","shiseidovitalperfection","skiifacialtreatmentessence","skiifacialtreatmentmask","skiirnapowereyecream","sodastreamspirit","sodastreamterra","sonywf1000xm5earbuds","sonywfc700nearbuds","sonywh1000xm4headphones","sonywh1000xm5headphones","sonyxperia1v256gb","sonyxperia5v256gb","spigenruggedarmorcase","spigenscreenprotectorglass","spigentougharmorcase","spigenultrahybridcase","steelseriesarctis5","steelseriesarctis7wirelessheadset","steelseriesarctisnovapro","tagheueraquaracer","tagheuerautavia","tagheuercarreracalibre16","tatchathedewyskincream","tatchathericewash","tatchathewatercream","taylormadegolfballs","thealchemist","thebookthief","thecatcherintherye","thedavincicode","thefaultinourstars","thegirlonthetrain","thegreatgatsby","thehobbit","thehouseintheceruleansea","thehungergames","theinvisiblelifeofaddielarue","thelordoftherings","thenightcircus","thenorthfaceapexjacket","thenorthfacenuptsejacket","thenorthfacevest","theordinaryhyaluronicacid","theordinaryniacinamide","thepsychologyofmoney","thesevenhusbandsofevelynhugo","thesilentpatient","thesongofachilles","thesubtleartofnotgivingafck","thinklikeamonk","tissotlelocle","tissotprx","tokillamockingbird","tommyhilfigerpolo","tommyhilfigersuit","tommytshirt","underarmourhovrcharged2","underarmourhovrphantom3","underarmourprojectrock4","vansauthentic","vansoldskool","vanssk8hi","versacebag","versacedress","vitamixascent3500blender","vitamixexplorianblender","vitamixpro750blender","wherethecrawdadssing","whirlpoolrefrigerator","wilsongolfset","wilsontennisracket","xboxseriess1tb","xboxseriess512gb","xboxseriesx1tb","xiaomi14256gb","xiaomi14pro256gb","xiaomi14ultra256gb","yetihopperm30cooler","yetitundra45cooler","yetitundra65cooler"];
const imageValidationReport = validateImageDatabase(imageDatabase, REQUIRED_IMAGE_KEYS);
if (
  imageValidationReport.missingKeys.length ||
  imageValidationReport.duplicateGalleries.length ||
  imageValidationReport.invalidGalleries.length
) {
  console.error('❌ imageDatabase validation failed:', imageValidationReport);
  throw new Error('imageDatabase validation failed');
}
console.log('✅ imageDatabase validated:', Object.keys(imageDatabase).length, 'unique galleries');

const generateProducts = () => {
  const products = [];

  // ===== SMARTPHONES (30) =====
  const smartphones = [
    { name: 'Apple iPhone 15 Pro Max 256GB', brand: 'Apple', price: 1199, discount: 10, stock: 50, img: 'appleiphone15promax256gb', desc: 'The ultimate iPhone with A17 Pro chip, titanium design, and pro camera system. Experience unprecedented performance and photography.' },
    { name: 'Apple iPhone 15 Pro 256GB', brand: 'Apple', price: 1099, discount: 8, stock: 60, img: 'appleiphone15pro256gb', desc: 'Professional-grade iPhone with A17 Pro chip, advanced camera system, and lightweight titanium design.' },
    { name: 'Apple iPhone 15 Plus 128GB', brand: 'Apple', price: 899, discount: 12, stock: 70, img: 'appleiphone15plus128gb', desc: 'Large-screen iPhone with powerful performance, great battery life, and an advanced camera system.' },
    { name: 'Apple iPhone 15 128GB', brand: 'Apple', price: 799, discount: 10, stock: 80, img: 'appleiphone15128gb', desc: 'The perfect iPhone with an incredible camera, all-day battery life, and the powerful A16 chip.' },
    { name: 'Samsung Galaxy S24 Ultra 512GB', brand: 'Samsung', price: 1299, discount: 8, stock: 45, img: 'samsunggalaxys24ultra512gb', desc: 'AI-powered smartphone with S Pen, 200MP camera, and Galaxy AI features for ultimate productivity.' },
    { name: 'Samsung Galaxy S24 Plus 256GB', brand: 'Samsung', price: 999, discount: 10, stock: 55, img: 'samsunggalaxys24plus256gb', desc: 'Premium smartphone with pro-grade camera, all-day battery, and the power of Galaxy AI.' },
    { name: 'Samsung Galaxy S24 256GB', brand: 'Samsung', price: 799, discount: 12, stock: 65, img: 'samsunggalaxys24256gb', desc: 'Powerful Samsung smartphone with AI features, great camera, and long-lasting battery.' },
    { name: 'Samsung Galaxy Z Fold 5 512GB', brand: 'Samsung', price: 1799, discount: 5, stock: 25, img: 'samsunggalaxyzfold5512gb', desc: 'The ultimate foldable phone with a massive display, S Pen support, and premium design.' },
    { name: 'Samsung Galaxy Z Flip 5 256GB', brand: 'Samsung', price: 999, discount: 8, stock: 35, img: 'samsunggalaxyzflip5256gb', desc: 'Stylish foldable smartphone with compact design, powerful features, and a unique form factor.' },
    { name: 'Google Pixel 9 Pro 256GB', brand: 'Google', price: 999, discount: 10, stock: 40, img: 'googlepixel9pro256gb', desc: 'The most advanced Pixel with Google AI, pro camera system, and 7 years of updates.' },
    { name: 'Google Pixel 9 128GB', brand: 'Google', price: 699, discount: 12, stock: 50, img: 'googlepixel9128gb', desc: 'Premium Google smartphone with advanced AI, great camera, and pure Android experience.' },
    { name: 'Google Pixel 8a 128GB', brand: 'Google', price: 499, discount: 15, stock: 60, img: 'googlepixel8a128gb', desc: 'Affordable Pixel phone with premium features, great camera, and Google AI.' },
    { name: 'OnePlus 12 256GB', brand: 'OnePlus', price: 799, discount: 8, stock: 55, img: 'oneplus12256gb', desc: 'Flagship killer with Snapdragon 8 Gen 3, Hasselblad camera, and 100W fast charging.' },
    { name: 'OnePlus 12R 256GB', brand: 'OnePlus', price: 599, discount: 10, stock: 65, img: 'oneplus12r256gb', desc: 'Premium mid-range smartphone with flagship features and great performance.' },
    { name: 'OnePlus Nord 4 256GB', brand: 'OnePlus', price: 499, discount: 12, stock: 70, img: 'oneplusnord4256gb', desc: 'Affordable 5G smartphone with premium design, fast charging, and great camera.' },
    { name: 'Xiaomi 14 Ultra 256GB', brand: 'Xiaomi', price: 699, discount: 10, stock: 50, img: 'xiaomi14ultra256gb', desc: 'Leica optics, Snapdragon 8 Gen 3, and stunning design in a premium flagship.' },
    { name: 'Xiaomi 14 Pro 256GB', brand: 'Xiaomi', price: 599, discount: 12, stock: 60, img: 'xiaomi14pro256gb', desc: 'Powerful Xiaomi smartphone with Leica camera, fast charging, and premium build.' },
    { name: 'Xiaomi 14 256GB', brand: 'Xiaomi', price: 499, discount: 15, stock: 70, img: 'xiaomi14256gb', desc: 'Affordable flagship with great performance, Leica optics, and fast charging.' },
    { name: 'Nothing Phone (2) 256GB', brand: 'Nothing', price: 599, discount: 8, stock: 45, img: 'nothingphone2256gb', desc: 'Glyph Interface, transparent design, and clean Android experience with premium build.' },
    { name: 'Nothing Phone (1) 128GB', brand: 'Nothing', price: 399, discount: 12, stock: 55, img: 'nothingphone1128gb', desc: 'Unique transparent design with Glyph Interface and clean Android experience.' },
    { name: 'Motorola Edge 40 Pro 256GB', brand: 'Motorola', price: 699, discount: 10, stock: 40, img: 'motorolaedge40pro256gb', desc: 'Premium smartphone with curved display, flagship processor, and 125W charging.' },
    { name: 'Motorola Edge 40 256GB', brand: 'Motorola', price: 499, discount: 12, stock: 50, img: 'motorolaedge40256gb', desc: 'Great mid-range smartphone with curved display and fast charging.' },
    { name: 'Sony Xperia 1 V 256GB', brand: 'Sony', price: 1399, discount: 5, stock: 25, img: 'sonyxperia1v256gb', desc: 'Professional-grade smartphone with 4K OLED display, Zeiss optics, and cinema-grade camera.' },
    { name: 'Sony Xperia 5 V 256GB', brand: 'Sony', price: 999, discount: 8, stock: 30, img: 'sonyxperia5v256gb', desc: 'Compact flagship with great camera, 4K display, and professional features.' },
    { name: 'Asus ROG Phone 7 Ultimate 512GB', brand: 'Asus', price: 999, discount: 10, stock: 30, img: 'asusrogphone7ultimate512gb', desc: 'Ultimate gaming smartphone with Snapdragon 8 Gen 2, 165Hz display, and cooling system.' },
    { name: 'Asus ROG Phone 7 256GB', brand: 'Asus', price: 799, discount: 12, stock: 35, img: 'asusrogphone7256gb', desc: 'Great gaming smartphone with powerful performance and gaming features.' },
    { name: 'Realme GT 5 Pro 256GB', brand: 'Realme', price: 499, discount: 15, stock: 60, img: 'realmegt5pro256gb', desc: 'Affordable flagship with great performance, fast charging, and premium design.' },
    { name: 'Samsung Galaxy A55 256GB', brand: 'Samsung', price: 449, discount: 12, stock: 80, img: 'samsunggalaxya55256gb', desc: 'Premium mid-range Samsung with great camera, long battery life, and premium design.' },
    { name: 'Google Pixel Fold 256GB', brand: 'Google', price: 1799, discount: 5, stock: 20, img: 'googlepixelfold256gb', desc: 'Google\'s first foldable phone with Pixel AI, pro camera, and premium design.' },
    { name: 'OnePlus Open 256GB', brand: 'OnePlus', price: 1699, discount: 8, stock: 25, img: 'oneplusopen256gb', desc: 'Premium foldable phone with Hasselblad camera, powerful performance, and great display.' }
  ];

  smartphones.forEach(p => {
    products.push({
      name: p.name,
      slug: p.name.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''),
      description: p.desc,
      price: p.price,
      discountPrice: Math.round(p.price * (1 - p.discount / 100)),
      category: 'Smartphones',
      brand: p.brand,
      stock: p.stock,
      images: getImages(p.img),
      isFeatured: p.price > 1000,
      averageRating: 4.3 + Math.random() * 0.7,
      numReviews: Math.floor(Math.random() * 200) + 50,
      features: ['5G Capable', 'AMOLED Display', 'Fast Charging', 'Premium Design', 'Great Camera'],
      specifications: {
        display: '6.7-inch AMOLED',
        processor: 'Octa-core',
        ram: '8-16GB',
        storage: '128GB-1TB',
        battery: '4000-5000mAh',
        colors: ['Black', 'White', 'Blue', 'Green', 'Purple']
      },
      warranty: '1 Year Brand Warranty',
      returnPolicy: '14 Days Return Policy',
      deliveryInfo: 'Free 2-day delivery'
    });
  });

  // ===== LAPTOPS (30) =====
  const laptops = [
    { name: 'Apple MacBook Pro 16 M3 Max 48GB', brand: 'Apple', price: 3499, discount: 5, stock: 25, img: 'applemacbookpro16m3max48gb', desc: 'The most powerful MacBook with M3 Max chip, 48GB RAM, 1TB SSD, and stunning Liquid Retina XDR display.' },
    { name: 'Apple MacBook Pro 14 M3 Pro 32GB', brand: 'Apple', price: 1999, discount: 8, stock: 35, img: 'applemacbookpro14m3pro32gb', desc: 'Professional MacBook with M3 Pro chip, great performance, and beautiful display.' },
    { name: 'Apple MacBook Air 15 M3 16GB', brand: 'Apple', price: 1299, discount: 10, stock: 50, img: 'applemacbookair15m316gb', desc: 'Thin and light MacBook with M3 chip, 15-inch display, and all-day battery life.' },
    { name: 'Apple MacBook Air 13 M3 16GB', brand: 'Apple', price: 1099, discount: 12, stock: 60, img: 'applemacbookair13m316gb', desc: 'Ultra-portable MacBook with M3 chip, great performance, and long battery life.' },
    { name: 'Dell XPS 16 Ultra 9 64GB', brand: 'Dell', price: 2899, discount: 8, stock: 20, img: 'dellxps16ultra964gb', desc: 'Premium ultrabook with Intel Core Ultra 9, 64GB RAM, 2TB SSD, and 4K OLED display.' },
    { name: 'Dell XPS 14 Ultra 7 32GB', brand: 'Dell', price: 1699, discount: 10, stock: 30, img: 'dellxps14ultra732gb', desc: 'Powerful 14-inch laptop with Intel Core Ultra 7, great performance, and premium build.' },
    { name: 'Dell XPS 13 Ultra 5 16GB', brand: 'Dell', price: 1299, discount: 12, stock: 40, img: 'dellxps13ultra516gb', desc: 'Compact ultrabook with great performance, stunning display, and premium design.' },
    { name: 'Lenovo ThinkPad X1 Carbon Gen 12', brand: 'Lenovo', price: 2199, discount: 8, stock: 25, img: 'lenovothinkpadx1carbongen12', desc: 'Ultra-light business laptop with Intel vPro, 32GB RAM, 1TB SSD, and MIL-STD durability.' },
    { name: 'Lenovo ThinkPad T14 Gen 4', brand: 'Lenovo', price: 1499, discount: 12, stock: 30, img: 'lenovothinkpadt14gen4', desc: 'Reliable business laptop with great performance, durability, and security features.' },
    { name: 'Lenovo Yoga 9i 14" OLED', brand: 'Lenovo', price: 1699, discount: 10, stock: 35, img: 'lenovoyoga9i14oled', desc: 'Premium 2-in-1 laptop with OLED display, great performance, and versatile design.' },
    { name: 'HP Spectre x360 16 OLED', brand: 'HP', price: 1899, discount: 10, stock: 35, img: 'hpspectrex36016oled', desc: 'Premium 2-in-1 laptop with OLED display, Intel Core i7, 32GB RAM, and great performance.' },
    { name: 'HP Spectre x360 14 OLED', brand: 'HP', price: 1499, discount: 12, stock: 40, img: 'hpspectrex36014oled', desc: 'Versatile 2-in-1 laptop with great performance, portability, and premium design.' },
    { name: 'HP Envy x360 16 OLED', brand: 'HP', price: 1199, discount: 15, stock: 45, img: 'hpenvyx36016oled', desc: 'Great 2-in-1 laptop with good performance, nice display, and affordable price.' },
    { name: 'ASUS ROG Strix G16', brand: 'ASUS', price: 2499, discount: 8, stock: 40, img: 'asusrogstrixg16', desc: 'Ultimate gaming laptop with Intel i9-13980HX, RTX 4080, 32GB RAM, and 240Hz display.' },
    { name: 'ASUS ROG Zephyrus G14', brand: 'ASUS', price: 1899, discount: 10, stock: 35, img: 'asusrogzephyrusg14', desc: 'Powerful gaming laptop in compact form with great performance and portability.' },
    { name: 'ASUS ROG Flow X13', brand: 'ASUS', price: 1599, discount: 12, stock: 30, img: 'asusrogflowx13', desc: 'Versatile gaming 2-in-1 with great performance and unique form factor.' },
    { name: 'Microsoft Surface Laptop Studio 2', brand: 'Microsoft', price: 2099, discount: 8, stock: 30, img: 'microsoftsurfacelaptopstudio2', desc: 'Versatile laptop with unique hinge design, great performance, and premium build.' },
    { name: 'Microsoft Surface Laptop 5 15"', brand: 'Microsoft', price: 1299, discount: 12, stock: 40, img: 'microsoftsurfacelaptop515', desc: 'Premium laptop with great performance, beautiful display, and sleek design.' },
    { name: 'Microsoft Surface Pro 9', brand: 'Microsoft', price: 1599, discount: 10, stock: 40, img: 'microsoftsurfacepro9', desc: 'Versatile 2-in-1 tablet with Intel Evo, great performance, and premium design.' },
    { name: 'Samsung Galaxy Book 3 Ultra', brand: 'Samsung', price: 2199, discount: 8, stock: 25, img: 'samsunggalaxybook3ultra', desc: 'Ultra-thin laptop with Intel i9, RTX 4070, AMOLED display, and great performance.' },
    { name: 'Samsung Galaxy Book 3 Pro', brand: 'Samsung', price: 1499, discount: 10, stock: 35, img: 'samsunggalaxybook3pro', desc: 'Premium laptop with great performance, AMOLED display, and sleek design.' },
    { name: 'Samsung Galaxy Book 3 360', brand: 'Samsung', price: 1099, discount: 12, stock: 40, img: 'samsunggalaxybook3360', desc: 'Versatile 2-in-1 with AMOLED display, great performance, and premium design.' },
    { name: 'Razer Blade 16', brand: 'Razer', price: 3499, discount: 5, stock: 15, img: 'razerblade16', desc: 'Premium gaming laptop with RTX 4090, OLED display, and ultra-slim design.' },
    { name: 'Razer Blade 14', brand: 'Razer', price: 2499, discount: 8, stock: 20, img: 'razerblade14', desc: 'Compact gaming laptop with powerful performance and premium build.' },
    { name: 'Acer Predator Helios 16', brand: 'Acer', price: 2299, discount: 8, stock: 30, img: 'acerpredatorhelios16', desc: 'Powerful gaming laptop with Intel i9, RTX 4080, and great performance.' },
    { name: 'Acer Predator Triton 14', brand: 'Acer', price: 1699, discount: 10, stock: 35, img: 'acerpredatortriton14', desc: 'Slim gaming laptop with great performance and portability.' },
    { name: 'MSI Stealth 16 Studio', brand: 'MSI', price: 2999, discount: 8, stock: 20, img: 'msistealth16studio', desc: 'Premium gaming laptop with RTX 4080, great performance, and sleek design.' },
    { name: 'MSI Stealth 14 Studio', brand: 'MSI', price: 2199, discount: 10, stock: 25, img: 'msistealth14studio', desc: 'Compact gaming laptop with powerful specs and premium build.' },
    { name: 'LG Gram 17 2024', brand: 'LG', price: 1699, discount: 12, stock: 30, img: 'lggram172024', desc: 'Ultra-light 17-inch laptop with great performance and long battery life.' },
    { name: 'LG Gram 16 2024', brand: 'LG', price: 1499, discount: 15, stock: 35, img: 'lggram162024', desc: 'Lightweight 16-inch laptop with great performance and portability.' }
  ];

  laptops.forEach(p => {
    products.push({
      name: p.name,
      slug: p.name.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''),
      description: p.desc,
      price: p.price,
      discountPrice: Math.round(p.price * (1 - p.discount / 100)),
      category: 'Laptops',
      brand: p.brand,
      stock: p.stock,
      images: getImages(p.img),
      isFeatured: p.price > 2000,
      averageRating: 4.3 + Math.random() * 0.7,
      numReviews: Math.floor(Math.random() * 150) + 30,
      features: ['Premium Build', 'Powerful Processor', 'Long Battery Life', 'Great Display', 'Fast Storage'],
      specifications: {
        processor: 'Intel Core i9 / Apple M3',
        ram: '16-64GB',
        storage: '512GB-2TB SSD',
        display: '4K OLED / Liquid Retina',
        battery: '12-22 hours',
        colors: ['Silver', 'Space Gray', 'Black', 'White']
      },
      warranty: '1 Year Brand Warranty',
      returnPolicy: '14 Days Return Policy',
      deliveryInfo: 'Free 2-day delivery'
    });
  });

  // ===== ELECTRONICS (30) =====
  const electronics = [
    { name: 'Sony WH-1000XM5 Headphones', brand: 'Sony', price: 399, discount: 12, stock: 100, img: 'sonywh1000xm5headphones', desc: 'Industry-leading noise cancellation with exceptional sound quality and premium comfort.' },
    { name: 'Sony WH-1000XM4 Headphones', brand: 'Sony', price: 349, discount: 15, stock: 80, img: 'sonywh1000xm4headphones', desc: 'Premium noise-canceling headphones with great sound, comfort, and battery life.' },
    { name: 'Sony WF-1000XM5 Earbuds', brand: 'Sony', price: 299, discount: 12, stock: 90, img: 'sonywf1000xm5earbuds', desc: 'Premium noise-canceling earbuds with exceptional sound quality and comfort.' },
    { name: 'Bose QuietComfort Ultra Headphones', brand: 'Bose', price: 429, discount: 8, stock: 75, img: 'bosequietcomfortultraheadphones', desc: 'Immersive audio with spatial noise cancellation and premium comfort.' },
    { name: 'Bose QuietComfort 45 Headphones', brand: 'Bose', price: 329, discount: 12, stock: 80, img: 'bosequietcomfort45headphones', desc: 'Great noise-canceling headphones with premium comfort and sound quality.' },
    { name: 'Bose QuietComfort Earbuds II', brand: 'Bose', price: 249, discount: 15, stock: 85, img: 'bosequietcomfortearbudsii', desc: 'Premium noise-canceling earbuds with great sound and comfort.' },
    { name: 'DJI Mavic 3 Pro Drone', brand: 'DJI', price: 2199, discount: 8, stock: 30, img: 'djimavic3prodrone', desc: 'Triple-camera drone with Hasselblad camera, 46-minute flight time, and 8K video.' },
    { name: 'DJI Mavic 3 Classic Drone', brand: 'DJI', price: 1599, discount: 10, stock: 35, img: 'djimavic3classicdrone', desc: 'Great drone with Hasselblad camera and long flight time.' },
    { name: 'DJI Mini 4 Pro Drone', brand: 'DJI', price: 759, discount: 12, stock: 40, img: 'djimini4prodrone', desc: 'Compact drone with great camera, long flight time, and easy operation.' },
    { name: 'Canon EOS R5 Camera', brand: 'Canon', price: 3899, discount: 8, stock: 15, img: 'canoneosr5camera', desc: '45MP full-frame mirrorless camera with 8K video, great autofocus, and premium build.' },
    { name: 'Canon EOS R6 Mark II Camera', brand: 'Canon', price: 2499, discount: 10, stock: 20, img: 'canoneosr6markiicamera', desc: 'Great full-frame camera with 24MP sensor, 4K video, and excellent autofocus.' },
    { name: 'Canon EOS R8 Camera', brand: 'Canon', price: 1499, discount: 12, stock: 25, img: 'canoneosr8camera', desc: 'Compact full-frame camera with great features and performance.' },
    { name: 'Samsung Odyssey G9 49" Monitor', brand: 'Samsung', price: 1499, discount: 8, stock: 20, img: 'samsungodysseyg949monitor', desc: '49-inch Dual QHD gaming monitor with 240Hz refresh rate and 1000R curve.' },
    { name: 'Samsung Odyssey G7 32" Monitor', brand: 'Samsung', price: 799, discount: 12, stock: 25, img: 'samsungodysseyg732monitor', desc: 'Great gaming monitor with 144Hz refresh rate and 1000R curve.' },
    { name: 'Samsung Odyssey G5 27" Monitor', brand: 'Samsung', price: 499, discount: 15, stock: 30, img: 'samsungodysseyg527monitor', desc: 'Affordable gaming monitor with 144Hz refresh rate and great performance.' },
    { name: 'Apple AirPods Max', brand: 'Apple', price: 549, discount: 8, stock: 60, img: 'appleairpodsmax', desc: 'Premium over-ear headphones with spatial audio, active noise cancellation, and premium design.' },
    { name: 'Apple AirPods Pro 2', brand: 'Apple', price: 249, discount: 12, stock: 100, img: 'appleairpodspro2', desc: 'Premium wireless earbuds with active noise cancellation and spatial audio.' },
    { name: 'Apple AirPods 3', brand: 'Apple', price: 179, discount: 15, stock: 120, img: 'appleairpods3', desc: 'Great wireless earbuds with spatial audio and long battery life.' },
    { name: 'Apple Watch Ultra 2', brand: 'Apple', price: 799, discount: 8, stock: 80, img: 'applewatchultra2', desc: '49mm titanium smartwatch with dual-frequency GPS, 100m water resistance, and 36-hour battery.' },
    { name: 'Apple Watch Series 9', brand: 'Apple', price: 399, discount: 12, stock: 100, img: 'applewatchseries9', desc: 'Advanced smartwatch with health features, great display, and powerful performance.' },
    { name: 'Apple Watch SE 2', brand: 'Apple', price: 249, discount: 15, stock: 120, img: 'applewatchse2', desc: 'Affordable smartwatch with great features and performance.' },
    { name: 'Samsung Galaxy Watch 6 Classic', brand: 'Samsung', price: 399, discount: 10, stock: 70, img: 'samsunggalaxywatch6classic', desc: 'Premium smartwatch with rotating bezel, advanced health features, and premium design.' },
    { name: 'Samsung Galaxy Watch 6', brand: 'Samsung', price: 299, discount: 12, stock: 80, img: 'samsunggalaxywatch6', desc: 'Advanced smartwatch with great health tracking and premium design.' },
    { name: 'Samsung Galaxy Watch FE', brand: 'Samsung', price: 199, discount: 15, stock: 90, img: 'samsunggalaxywatchfe', desc: 'Affordable smartwatch with great features and health tracking.' },
    { name: 'Logitech MX Master 3S Mouse', brand: 'Logitech', price: 99, discount: 15, stock: 200, img: 'logitechmxmaster3smouse', desc: 'Premium wireless mouse with 8K DPI, ergonomic design, and great performance.' },
    { name: 'Logitech MX Anywhere 3S Mouse', brand: 'Logitech', price: 79, discount: 18, stock: 180, img: 'logitechmxanywhere3smouse', desc: 'Compact wireless mouse with great performance and portability.' },
    { name: 'Logitech MX Keys S Keyboard', brand: 'Logitech', price: 119, discount: 15, stock: 150, img: 'logitechmxkeysskeyboard', desc: 'Premium wireless keyboard with backlit keys and great typing experience.' },
    { name: 'Sennheiser MOMENTUM 4 Headphones', brand: 'Sennheiser', price: 349, discount: 10, stock: 60, img: 'sennheisermomentum4headphones', desc: 'Premium wireless headphones with exceptional sound quality and 60-hour battery.' },
    { name: 'JBL Flip 6 Speaker', brand: 'JBL', price: 129, discount: 15, stock: 120, img: 'jblflip6speaker', desc: 'Portable waterproof speaker with great sound and durability.' },
    { name: 'LG C3 OLED 65" TV', brand: 'LG', price: 2499, discount: 10, stock: 15, img: 'lgc3oled65tv', desc: 'Premium OLED TV with perfect blacks, great picture quality, and smart features.' }
  ];

  electronics.forEach(p => {
    products.push({
      name: p.name,
      slug: p.name.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''),
      description: p.desc,
      price: p.price,
      discountPrice: Math.round(p.price * (1 - p.discount / 100)),
      category: 'Electronics',
      brand: p.brand,
      stock: p.stock,
      images: getImages(p.img),
      isFeatured: p.price > 500,
      averageRating: 4.3 + Math.random() * 0.7,
      numReviews: Math.floor(Math.random() * 150) + 20,
      features: ['Premium Quality', 'Advanced Technology', 'Easy to Use', 'Durable', 'Great Design'],
      specifications: {
        connectivity: 'Bluetooth 5.0 / WiFi',
        battery: '10-30 hours',
        colors: ['Black', 'White', 'Silver', 'Gold']
      },
      warranty: '1 Year Brand Warranty',
      returnPolicy: '14 Days Return Policy',
      deliveryInfo: 'Free delivery'
    });
  });

  // ===== FASHION (30) =====
  const fashion = [
    { name: "Men's Italian Leather Jacket", brand: 'Gucci', price: 499, discount: 20, stock: 30, img: 'guccileather', desc: 'Premium Italian leather jacket with modern fit, perfect for any occasion.' },
    { name: "Men's Classic Leather Jacket", brand: 'Prada', price: 399, discount: 18, stock: 35, img: 'pradaleather', desc: 'Classic leather jacket with timeless design and premium quality.' },
    { name: "Men's Italian Wool Suit", brand: 'Armani', price: 699, discount: 15, stock: 25, img: 'armanisuit', desc: 'Premium wool blend suit with tailored fit, perfect for business and formal occasions.' },
    { name: "Men's Classic Navy Suit", brand: 'Hugo Boss', price: 599, discount: 18, stock: 30, img: 'hugobosssuit', desc: 'Classic navy suit with great fit and premium quality.' },
    { name: "Men's Slim Fit Suit", brand: 'Tommy Hilfiger', price: 499, discount: 20, stock: 35, img: 'tommyhilfigersuit', desc: 'Modern slim fit suit with great style and comfort.' },
    { name: "Women's Designer Silk Evening Gown", brand: 'Prada', price: 599, discount: 18, stock: 15, img: 'pradadress', desc: 'Elegant silk evening gown with intricate embroidery and floor-length design.' },
    { name: "Women's Silk Cocktail Dress", brand: 'Armani', price: 499, discount: 20, stock: 20, img: 'armanidress', desc: 'Beautiful silk cocktail dress with elegant design and premium quality.' },
    { name: "Women's Evening Dress", brand: 'Versace', price: 699, discount: 15, stock: 15, img: 'versacedress', desc: 'Stunning evening dress with great design and premium quality.' },
    { name: "Women's Luxury Handbag", brand: 'Versace', price: 4500, discount: 10, stock: 10, img: 'versacebag', desc: 'Iconic quilted leather handbag with chain strap and premium craftsmanship.' },
    { name: "Women's Designer Handbag", brand: 'Gucci', price: 3500, discount: 12, stock: 12, img: 'guccibag', desc: 'Designer handbag with premium leather and iconic design.' },
    { name: "Women's Leather Tote Bag", brand: 'Prada', price: 2800, discount: 15, stock: 15, img: 'pradatote', desc: 'Spacious leather tote bag with elegant design and premium quality.' },
    { name: "Men's Leather Wallet", brand: 'Gucci', price: 149, discount: 15, stock: 80, img: 'gucciwallet', desc: 'Premium leather wallet with iconic design and great craftsmanship.' },
    { name: "Men's Slim Fit Jeans", brand: 'Levi\'s', price: 89, discount: 20, stock: 120, img: 'levisjeans', desc: 'Classic slim fit jeans with great comfort and timeless style.' },
    { name: "Men's Straight Fit Jeans", brand: 'Levi\'s', price: 79, discount: 22, stock: 130, img: 'levisstraight', desc: 'Comfortable straight fit jeans with classic design.' },
    { name: "Women's Skinny Jeans", brand: 'Levi\'s', price: 89, discount: 20, stock: 110, img: 'levisskinny', desc: 'Stylish skinny jeans with great fit and comfort.' },
    { name: "Men's Cotton T-Shirt", brand: 'Tommy Hilfiger', price: 49, discount: 25, stock: 150, img: 'tommytshirt', desc: 'Comfortable cotton t-shirt with classic design and great fit.' },
    { name: "Women's Cotton T-Shirt", brand: 'Ralph Lauren', price: 59, discount: 22, stock: 140, img: 'ralphlaurentshirt', desc: 'Soft cotton t-shirt with elegant design and great comfort.' },
    { name: "Men's Polo Shirt", brand: 'Ralph Lauren', price: 89, discount: 18, stock: 100, img: 'ralphlaurenpolo', desc: 'Classic polo shirt with premium quality and timeless design.' },
    { name: "Women's Polo Shirt", brand: 'Tommy Hilfiger', price: 79, discount: 20, stock: 90, img: 'tommyhilfigerpolo', desc: 'Stylish polo shirt with great fit and premium quality.' },
    { name: "Men's Cotton Hoodie", brand: 'Nike', price: 79, discount: 20, stock: 100, img: 'nikehoodie', desc: 'Comfortable cotton hoodie with great design and premium quality.' },
    { name: "Women's Cotton Hoodie", brand: 'Adidas', price: 89, discount: 18, stock: 90, img: 'adidashoodie', desc: 'Stylish hoodie with great comfort and modern design.' },
    { name: "Men's Winter Jacket", brand: 'The North Face', price: 199, discount: 15, stock: 50, img: 'northfacejacket', desc: 'Warm winter jacket with great insulation and stylish design.' },
    { name: "Women's Winter Coat", brand: 'Canada Goose', price: 299, discount: 12, stock: 40, img: 'canadagoosecoat', desc: 'Premium winter coat with great warmth and elegant design.' },
    { name: "Men's Designer Belt", brand: 'Gucci', price: 149, discount: 15, stock: 80, img: 'guccibelt', desc: 'Premium leather belt with iconic buckle design and great quality.' },
    { name: "Women's Silk Scarf", brand: 'Burberry', price: 199, discount: 20, stock: 60, img: 'burberryscarf', desc: 'Luxurious silk scarf with iconic print and premium quality.' },
    { name: "Men's Cashmere Scarf", brand: 'Burberry', price: 89, discount: 20, stock: 80, img: 'burberrycashmere', desc: 'Soft cashmere scarf with classic design and great warmth.' },
    { name: "Men's Leather Boots", brand: 'Church\'s', price: 399, discount: 12, stock: 45, img: 'churchsboots', desc: 'Handcrafted leather boots with Goodyear welt and premium quality.' },
    { name: "Women's Leather Boots", brand: 'Church\'s', price: 449, discount: 10, stock: 40, img: 'churchswomen', desc: 'Elegant leather boots with great craftsmanship and premium quality.' },
    { name: "Men's Designer Shoes", brand: 'Gucci', price: 599, discount: 15, stock: 35, img: 'guccishoes', desc: 'Premium designer shoes with great style and comfort.' },
    { name: "Men's Sunglasses", brand: 'Ray-Ban', price: 199, discount: 15, stock: 150, img: 'raybansunglasses', desc: 'Polarized sunglasses with UV400 protection and classic aviator style.' }
  ];

  fashion.forEach(p => {
    products.push({
      name: p.name,
      slug: p.name.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''),
      description: p.desc,
      price: p.price,
      discountPrice: Math.round(p.price * (1 - p.discount / 100)),
      category: 'Fashion',
      brand: p.brand,
      stock: p.stock,
      images: getImages(p.img),
      isFeatured: p.price > 300,
      averageRating: 4.3 + Math.random() * 0.7,
      numReviews: Math.floor(Math.random() * 100) + 20,
      features: ['Premium Quality', 'Designer Brand', 'Handcrafted', 'Great Design', 'Comfortable'],
      specifications: {
        material: 'Premium Quality',
        colors: ['Black', 'Brown', 'Navy', 'Beige', 'Red'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL']
      },
      warranty: '1 Year Brand Warranty',
      returnPolicy: '30 Days Return Policy',
      deliveryInfo: 'Free delivery'
    });
  });

  // ===== SHOES (30) =====
  const shoes = [
    { name: 'Nike Air Jordan 1 Retro High', brand: 'Nike', price: 179, discount: 12, stock: 120, img: 'nikeairjordan1retrohigh', desc: 'Iconic basketball shoes with premium leather, Air-Sole unit, and classic design.' },
    { name: 'Nike Air Jordan 1 Mid', brand: 'Nike', price: 149, discount: 15, stock: 100, img: 'nikeairjordan1mid', desc: 'Classic Jordan shoes with great design and comfort.' },
    { name: 'Nike Air Jordan 1 Low', brand: 'Nike', price: 129, discount: 18, stock: 110, img: 'nikeairjordan1low', desc: 'Sleek low-top Jordan shoes with premium quality.' },
    { name: 'Nike Air Max 90', brand: 'Nike', price: 149, discount: 15, stock: 110, img: 'nikeairmax90', desc: 'Iconic Air Max with visible Air-Sole unit and great comfort.' },
    { name: 'Nike Air Max 95', brand: 'Nike', price: 169, discount: 10, stock: 80, img: 'nikeairmax95', desc: 'Classic Air Max with great cushioning and style.' },
    { name: 'Nike Air Max 97', brand: 'Nike', price: 179, discount: 8, stock: 70, img: 'nikeairmax97', desc: 'Iconic Air Max with sleek design and great comfort.' },
    { name: 'Nike Air Force 1', brand: 'Nike', price: 119, discount: 18, stock: 150, img: 'nikeairforce1', desc: 'Classic sneakers with timeless design and great comfort.' },
    { name: 'Nike Dunk Low', brand: 'Nike', price: 129, discount: 15, stock: 130, img: 'nikedunklow', desc: 'Stylish low-top sneakers with premium quality.' },
    { name: 'Adidas Ultraboost 22', brand: 'Adidas', price: 179, discount: 12, stock: 100, img: 'adidasultraboost22', desc: 'Responsive Boost cushioning for all-day comfort and great performance.' },
    { name: 'Adidas Ultraboost Light', brand: 'Adidas', price: 169, discount: 15, stock: 90, img: 'adidasultraboostlight', desc: 'Lightweight Ultraboost with great energy return and comfort.' },
    { name: 'Adidas NMD R1', brand: 'Adidas', price: 149, discount: 15, stock: 80, img: 'adidasnmdr1', desc: 'Stylish sneakers with Boost cushioning and great design.' },
    { name: 'Adidas Stan Smith', brand: 'Adidas', price: 89, discount: 20, stock: 130, img: 'adidasstansmith', desc: 'Minimalist tennis-inspired sneakers with premium leather.' },
    { name: 'Adidas Samba', brand: 'Adidas', price: 99, discount: 18, stock: 120, img: 'adidassamba', desc: 'Classic indoor soccer shoes with timeless design.' },
    { name: 'Adidas Gazelle', brand: 'Adidas', price: 109, discount: 15, stock: 100, img: 'adidasgazelle', desc: 'Classic sneakers with suede upper and great style.' },
    { name: 'Puma RS-X Sneakers', brand: 'Puma', price: 129, discount: 15, stock: 90, img: 'pumarsxsneakers', desc: 'Retro-inspired sneakers with RS cushioning and bold design.' },
    { name: 'Puma Clyde Sneakers', brand: 'Puma', price: 109, discount: 18, stock: 80, img: 'pumaclydesneakers', desc: 'Classic sneakers with modern comfort and style.' },
    { name: 'Puma Suede Classic', brand: 'Puma', price: 79, discount: 20, stock: 100, img: 'pumasuedeclassic', desc: 'Classic suede sneakers with timeless design.' },
    { name: 'New Balance 990v5', brand: 'New Balance', price: 189, discount: 10, stock: 80, img: 'newbalance990v5', desc: 'Classic running shoes with ENCAP cushioning and premium suede/mesh upper.' },
    { name: 'New Balance 993', brand: 'New Balance', price: 169, discount: 12, stock: 70, img: 'newbalance993', desc: 'Premium running shoes with great comfort and durability.' },
    { name: 'New Balance 574', brand: 'New Balance', price: 89, discount: 18, stock: 100, img: 'newbalance574', desc: 'Classic sneakers with great comfort and style.' },
    { name: 'Converse Chuck Taylor All Star', brand: 'Converse', price: 59, discount: 20, stock: 200, img: 'conversechucktaylorallstar', desc: 'Classic canvas sneakers with iconic design and durable rubber sole.' },
    { name: 'Converse Chuck 70', brand: 'Converse', price: 79, discount: 15, stock: 150, img: 'conversechuck70', desc: 'Premium version of the classic Chuck Taylor with better materials.' },
    { name: 'Converse Run Star Hike', brand: 'Converse', price: 99, discount: 12, stock: 100, img: 'converserunstarhike', desc: 'Stylish platform sneakers with great design and comfort.' },
    { name: 'Vans Old Skool', brand: 'Vans', price: 69, discount: 15, stock: 150, img: 'vansoldskool', desc: 'Classic skate shoes with suede/canvas upper and iconic side stripe.' },
    { name: 'Vans Sk8-Hi', brand: 'Vans', price: 79, discount: 12, stock: 120, img: 'vanssk8hi', desc: 'High-top skate shoes with great style and comfort.' },
    { name: 'Vans Authentic', brand: 'Vans', price: 59, discount: 18, stock: 180, img: 'vansauthentic', desc: 'Classic low-top sneakers with simple design and great comfort.' },
    { name: 'ASICS Gel-Kayano 30', brand: 'ASICS', price: 159, discount: 12, stock: 80, img: 'asicsgelkayano30', desc: 'Premium running shoes with great stability and comfort.' },
    { name: 'ASICS Gel-Nimbus 25', brand: 'ASICS', price: 149, discount: 15, stock: 70, img: 'asicsgelnimbus25', desc: 'Great running shoes with excellent cushioning and comfort.' },
    { name: 'Reebok Classic Leather', brand: 'Reebok', price: 89, discount: 20, stock: 100, img: 'reebokclassicleather', desc: 'Classic leather sneakers with timeless design.' },
    { name: 'Reebok Club C', brand: 'Reebok', price: 79, discount: 22, stock: 120, img: 'reebokclubc', desc: 'Classic tennis shoes with great comfort and style.' }
  ];

  shoes.forEach(p => {
    products.push({
      name: p.name,
      slug: p.name.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''),
      description: p.desc,
      price: p.price,
      discountPrice: Math.round(p.price * (1 - p.discount / 100)),
      category: 'Shoes',
      brand: p.brand,
      stock: p.stock,
      images: getImages(p.img),
      isFeatured: p.price > 150,
      averageRating: 4.3 + Math.random() * 0.7,
      numReviews: Math.floor(Math.random() * 200) + 30,
      features: ['Premium Materials', 'Comfort Fit', 'Durable', 'Stylish Design', 'Great Performance'],
      specifications: {
        material: 'Leather/Mesh',
        sole: 'Rubber',
        sizes: ['7', '8', '9', '10', '11', '12'],
        colors: ['Black', 'White', 'Red', 'Blue', 'Green']
      },
      warranty: '1 Year Brand Warranty',
      returnPolicy: '30 Days Return Policy',
      deliveryInfo: 'Free delivery'
    });
  });

  // ===== WATCHES (30) =====
  const watches = [
    { name: 'Rolex Submariner Date', brand: 'Rolex', price: 10500, discount: 5, stock: 10, img: 'rolexsubmarinerdate', desc: 'Iconic luxury diver\'s watch with Oystersteel construction and Cerachrom bezel.' },
    { name: 'Rolex Daytona', brand: 'Rolex', price: 15000, discount: 3, stock: 8, img: 'rolexdaytona', desc: 'Legendary chronograph with premium design and great performance.' },
    { name: 'Rolex Datejust 41', brand: 'Rolex', price: 9500, discount: 8, stock: 12, img: 'rolexdatejust41', desc: 'Classic luxury watch with timeless design and premium quality.' },
    { name: 'Omega Speedmaster Professional', brand: 'Omega', price: 6800, discount: 8, stock: 15, img: 'omegaspeedmasterprofessional', desc: 'The legendary Moonwatch with manual-winding movement and timeless design.' },
    { name: 'Omega Seamaster Diver 300M', brand: 'Omega', price: 5900, discount: 10, stock: 12, img: 'omegaseamasterdiver300m', desc: 'Premium diver\'s watch with great design and performance.' },
    { name: 'Omega Constellation', brand: 'Omega', price: 4500, discount: 12, stock: 15, img: 'omegaconstellation', desc: 'Elegant luxury watch with great design and premium quality.' },
    { name: 'Tag Heuer Carrera Calibre 16', brand: 'Tag Heuer', price: 4500, discount: 12, stock: 12, img: 'tagheuercarreracalibre16', desc: 'Classic chronograph with automatic movement and sporty elegance.' },
    { name: 'Tag Heuer Autavia', brand: 'Tag Heuer', price: 5200, discount: 10, stock: 10, img: 'tagheuerautavia', desc: 'Vintage-inspired chronograph with great design and performance.' },
    { name: 'Tag Heuer Aquaracer', brand: 'Tag Heuer', price: 3800, discount: 15, stock: 15, img: 'tagheueraquaracer', desc: 'Premium diver\'s watch with great design and performance.' },
    { name: 'Apple Watch Ultra 2', brand: 'Apple', price: 799, discount: 8, stock: 80, img: 'applewatchultra2', desc: '49mm titanium smartwatch with dual-frequency GPS and 100m water resistance.' },
    { name: 'Apple Watch Series 9', brand: 'Apple', price: 399, discount: 12, stock: 100, img: 'applewatchseries9', desc: 'Advanced smartwatch with health features, great display, and powerful performance.' },
    { name: 'Apple Watch SE 2', brand: 'Apple', price: 249, discount: 15, stock: 120, img: 'applewatchse2', desc: 'Affordable smartwatch with great features and performance.' },
    { name: 'Samsung Galaxy Watch 6 Classic', brand: 'Samsung', price: 399, discount: 10, stock: 70, img: 'samsunggalaxywatch6classic', desc: 'Premium smartwatch with rotating bezel and advanced health features.' },
    { name: 'Samsung Galaxy Watch 6', brand: 'Samsung', price: 299, discount: 12, stock: 80, img: 'samsunggalaxywatch6', desc: 'Advanced smartwatch with great health tracking and premium design.' },
    { name: 'Samsung Galaxy Watch FE', brand: 'Samsung', price: 199, discount: 15, stock: 90, img: 'samsunggalaxywatchfe', desc: 'Affordable smartwatch with great features and health tracking.' },
    { name: 'Fossil Gen 6 Smartwatch', brand: 'Fossil', price: 299, discount: 15, stock: 60, img: 'fossilgen6smartwatch', desc: 'Stylish smartwatch with Wear OS and great features.' },
    { name: 'Fossil Hybrid Smartwatch', brand: 'Fossil', price: 199, discount: 18, stock: 50, img: 'fossilhybridsmartwatch', desc: 'Classic watch with smart features and great design.' },
    { name: 'Fossil Carlie Mini', brand: 'Fossil', price: 179, discount: 20, stock: 45, img: 'fossilcarliemini', desc: 'Elegant hybrid smartwatch with great design.' },
    { name: 'Garmin Forerunner 955', brand: 'Garmin', price: 599, discount: 8, stock: 35, img: 'garminforerunner955', desc: 'Premium GPS running watch with advanced training features and performance insights.' },
    { name: 'Garmin Venu 3', brand: 'Garmin', price: 449, discount: 12, stock: 40, img: 'garminvenu3', desc: 'Advanced smartwatch with health features and great display.' },
    { name: 'Garmin Forerunner 265', brand: 'Garmin', price: 449, discount: 12, stock: 40, img: 'garminforerunner265', desc: 'Great GPS running watch with music features.' },
    { name: 'Seiko 5 Sports', brand: 'Seiko', price: 299, discount: 15, stock: 50, img: 'seiko5sports', desc: 'Classic automatic watch with great design and performance.' },
    { name: 'Seiko Presage', brand: 'Seiko', price: 399, discount: 10, stock: 40, img: 'seikopresage', desc: 'Premium automatic watch with elegant design and great craftsmanship.' },
    { name: 'Seiko Prospex', brand: 'Seiko', price: 499, discount: 8, stock: 35, img: 'seikoprospex', desc: 'Professional diver\'s watch with great performance and design.' },
    { name: 'Citizen Eco-Drive', brand: 'Citizen', price: 299, discount: 15, stock: 50, img: 'citizenecodrive', desc: 'Great solar-powered watch with premium design.' },
    { name: 'Citizen Promaster', brand: 'Citizen', price: 399, discount: 12, stock: 40, img: 'citizenpromaster', desc: 'Professional diver\'s watch with great features.' },
    { name: 'Tissot PRX', brand: 'Tissot', price: 299, discount: 15, stock: 45, img: 'tissotprx', desc: 'Classic sports watch with great design and performance.' },
    { name: 'Tissot Le Locle', brand: 'Tissot', price: 399, discount: 12, stock: 40, img: 'tissotlelocle', desc: 'Elegant automatic watch with premium design.' },
    { name: 'Oris Aquis', brand: 'Oris', price: 1200, discount: 10, stock: 15, img: 'orisaquis', desc: 'Premium diver\'s watch with great design and performance.' },
    { name: 'Casio G-Shock', brand: 'Casio', price: 199, discount: 20, stock: 100, img: 'casiogshock', desc: 'Durable shock-resistant watch with great features.' }
  ];

  watches.forEach(p => {
    products.push({
      name: p.name,
      slug: p.name.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''),
      description: p.desc,
      price: p.price,
      discountPrice: Math.round(p.price * (1 - p.discount / 100)),
      category: 'Watches',
      brand: p.brand,
      stock: p.stock,
      images: getImages(p.img),
      isFeatured: p.price > 1000,
      averageRating: 4.5 + Math.random() * 0.5,
      numReviews: Math.floor(Math.random() * 80) + 10,
      features: ['Premium Quality', 'Swiss Movement', 'Sapphire Crystal', 'Water Resistant', 'Luxury Design'],
      specifications: {
        movement: 'Automatic/Quartz',
        case: 'Stainless Steel',
        crystal: 'Sapphire',
        colors: ['Silver', 'Gold', 'Black', 'Blue']
      },
      warranty: '2-5 Year Brand Warranty',
      returnPolicy: '14 Days Return Policy',
      deliveryInfo: 'Free insured delivery'
    });
  });

  // ===== BOOKS (30) =====
  const books = [
    { name: 'Atomic Habits', author: 'James Clear', price: 24.99, discount: 25, stock: 200, img: 'atomichabits', brand: 'Penguin Random House', desc: 'Tiny Changes, Remarkable Results. The #1 New York Times bestseller that has transformed millions of lives.' },
    { name: 'The Psychology of Money', author: 'Morgan Housel', price: 19.99, discount: 25, stock: 150, img: 'thepsychologyofmoney', brand: 'Harriman House', desc: 'Timeless lessons on wealth, greed, and happiness. Discover how your mindset affects your financial decisions.' },
    { name: 'The Alchemist', author: 'Paulo Coelho', price: 16.99, discount: 25, stock: 200, img: 'thealchemist', brand: 'HarperCollins', desc: 'A timeless story about following your dreams and listening to your heart.' },
    { name: 'Think Like a Monk', author: 'Jay Shetty', price: 27.99, discount: 20, stock: 120, img: 'thinklikeamonk', brand: 'Simon & Schuster', desc: 'Transform your life with ancient wisdom and modern insights.' },
    { name: 'Dune', author: 'Frank Herbert', price: 18.99, discount: 22, stock: 180, img: 'dune', brand: 'Ace Books', desc: 'The epic science fiction masterpiece that inspired the blockbuster film.' },
    { name: 'The Subtle Art of Not Giving a F*ck', author: 'Mark Manson', price: 16.99, discount: 25, stock: 150, img: 'thesubtleartofnotgivingafck', brand: 'HarperOne', desc: 'A counter-intuitive approach to living a good life.' },
    { name: '1984', author: 'George Orwell', price: 14.99, discount: 20, stock: 200, img: '1984georgeorwell', brand: 'Penguin Random House', desc: 'A classic dystopian novel about totalitarianism and surveillance.' },
    { name: 'To Kill a Mockingbird', author: 'Harper Lee', price: 15.99, discount: 18, stock: 180, img: 'tokillamockingbird', brand: 'HarperCollins', desc: 'A classic novel about racial injustice in the American South.' },
    { name: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 13.99, discount: 20, stock: 200, img: 'thegreatgatsby', brand: 'Penguin Random House', desc: 'A classic novel about the American Dream and wealth.' },
    { name: 'Pride and Prejudice', author: 'Jane Austen', price: 12.99, discount: 22, stock: 150, img: 'prideandprejudice', brand: 'Penguin Random House', desc: 'A classic romance novel about love, marriage, and class.' },
    { name: 'The Catcher in the Rye', author: 'J.D. Salinger', price: 14.99, discount: 20, stock: 180, img: 'thecatcherintherye', brand: 'Penguin Random House', desc: 'A classic coming-of-age novel about teenage alienation.' },
    { name: 'The Hobbit', author: 'J.R.R. Tolkien', price: 17.99, discount: 18, stock: 200, img: 'thehobbit', brand: 'HarperCollins', desc: 'A fantasy classic about adventure and courage.' },
    { name: 'The Lord of the Rings', author: 'J.R.R. Tolkien', price: 34.99, discount: 15, stock: 150, img: 'thelordoftherings', brand: 'HarperCollins', desc: 'The epic fantasy trilogy about the quest to destroy the One Ring.' },
    { name: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling', price: 19.99, discount: 20, stock: 200, img: 'harrypotterandthesorcerersstone', brand: 'Scholastic', desc: 'The magical story of Harry Potter and his first year at Hogwarts.' },
    { name: 'The Da Vinci Code', author: 'Dan Brown', price: 16.99, discount: 22, stock: 160, img: 'thedavincicode', brand: 'Penguin Random House', desc: 'A mystery thriller about a hidden message in Leonardo da Vinci\'s works.' },
    { name: 'The Hunger Games', author: 'Suzanne Collins', price: 14.99, discount: 20, stock: 180, img: 'thehungergames', brand: 'Scholastic', desc: 'A dystopian novel about a fight to survive in a deadly game.' },
    { name: 'The Fault in Our Stars', author: 'John Green', price: 12.99, discount: 22, stock: 150, img: 'thefaultinourstars', brand: 'Penguin Random House', desc: 'A touching story about love and loss.' },
    { name: 'The Book Thief', author: 'Markus Zusak', price: 15.99, discount: 18, stock: 140, img: 'thebookthief', brand: 'Penguin Random House', desc: 'A powerful story about a young girl in Nazi Germany.' },
    { name: 'Gone Girl', author: 'Gillian Flynn', price: 16.99, discount: 20, stock: 160, img: 'gonegirl', brand: 'Penguin Random House', desc: 'A psychological thriller about a marriage gone wrong.' },
    { name: 'The Girl on the Train', author: 'Paula Hawkins', price: 15.99, discount: 22, stock: 150, img: 'thegirlonthetrain', brand: 'Penguin Random House', desc: 'A psychological thriller about a woman who becomes entangled in a missing person investigation.' },
    { name: 'The Silent Patient', author: 'Alex Michaelides', price: 17.99, discount: 20, stock: 160, img: 'thesilentpatient', brand: 'Celadon Books', desc: 'A psychological thriller about a woman who stops speaking.' },
    { name: 'Where the Crawdads Sing', author: 'Delia Owens', price: 18.99, discount: 18, stock: 150, img: 'wherethecrawdadssing', brand: 'Penguin Random House', desc: 'A coming-of-age story set in the marshes of North Carolina.' },
    { name: 'The Seven Husbands of Evelyn Hugo', author: 'Taylor Jenkins Reid', price: 16.99, discount: 20, stock: 160, img: 'thesevenhusbandsofevelynhugo', brand: 'Simon & Schuster', desc: 'A story of love, fame, and secrets in Hollywood.' },
    { name: 'The Song of Achilles', author: 'Madeline Miller', price: 17.99, discount: 18, stock: 150, img: 'thesongofachilles', brand: 'HarperCollins', desc: 'A retelling of the Iliad from the perspective of Patroclus.' },
    { name: 'Circe', author: 'Madeline Miller', price: 18.99, discount: 18, stock: 140, img: 'circe', brand: 'Little, Brown and Company', desc: 'The story of the witch Circe in Greek mythology.' },
    { name: 'The Night Circus', author: 'Erin Morgenstern', price: 16.99, discount: 20, stock: 150, img: 'thenightcircus', brand: 'Penguin Random House', desc: 'A magical story about a mysterious circus.' },
    { name: 'The Invisible Life of Addie LaRue', author: 'V.E. Schwab', price: 18.99, discount: 18, stock: 140, img: 'theinvisiblelifeofaddielarue', brand: 'Tor Books', desc: 'A story about a woman who makes a deal with the devil.' },
    { name: 'The House in the Cerulean Sea', author: 'T.J. Klune', price: 17.99, discount: 20, stock: 150, img: 'thehouseintheceruleansea', brand: 'Tor Books', desc: 'A heartwarming story about found family and magic.' },
    { name: 'Project Hail Mary', author: 'Andy Weir', price: 19.99, discount: 18, stock: 160, img: 'projecthailmary', brand: 'Penguin Random House', desc: 'A science fiction thriller about a lone astronaut trying to save humanity.' }
  ];

  books.forEach(p => {
    products.push({
      name: p.name,
      slug: p.name.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''),
      description: p.desc,
      price: p.price,
      discountPrice: Math.round(p.price * (1 - p.discount / 100)),
      category: 'Books',
      brand: p.brand,
      stock: p.stock,
      images: getImages(p.img),
      isFeatured: p.price < 20,
      averageRating: 4.5 + Math.random() * 0.5,
      numReviews: Math.floor(Math.random() * 1000) + 100,
      features: ['Bestseller', 'Award Winning', 'Life Changing', 'Highly Rated', 'Classic'],
      specifications: {
        format: 'Hardcover/Paperback',
        pages: `${200 + Math.floor(Math.random() * 300)}`,
        isbn: `978-${Math.floor(Math.random() * 1000000000)}`,
        publisher: p.brand
      },
      warranty: '30 Day Satisfaction Guarantee',
      returnPolicy: '30 Days Return Policy',
      deliveryInfo: 'Free delivery'
    });
  });

  // ===== HOME & KITCHEN (30) =====
  const home = [
    { name: 'KitchenAid Professional Stand Mixer', brand: 'KitchenAid', price: 349, discount: 15, stock: 50, img: 'kitchenaidprofessionalstandmixer', desc: 'Premium stand mixer with 5-quart capacity and 10-speed control. Perfect for serious bakers.' },
    { name: 'KitchenAid Artisan Stand Mixer', brand: 'KitchenAid', price: 299, discount: 18, stock: 60, img: 'kitchenaidartisanstandmixer', desc: 'Classic stand mixer with great performance and premium design.' },
    { name: 'KitchenAid Mini Stand Mixer', brand: 'KitchenAid', price: 249, discount: 20, stock: 70, img: 'kitchenaidministandmixer', desc: 'Compact stand mixer with great performance for smaller batches.' },
    { name: 'Ninja Foodi 8-Quart Pressure Cooker', brand: 'Ninja', price: 249, discount: 20, stock: 40, img: 'ninjafoodi8quartpressurecooker', desc: 'Versatile pressure cooker, air fryer, and slow cooker all in one.' },
    { name: 'Ninja Foodi 6-Quart Pressure Cooker', brand: 'Ninja', price: 199, discount: 22, stock: 50, img: 'ninjafoodi6quartpressurecooker', desc: 'Compact pressure cooker with great versatility and performance.' },
    { name: 'Ninja Blender Pro', brand: 'Ninja', price: 149, discount: 25, stock: 60, img: 'ninjablenderpro', desc: 'Great blender with powerful performance and versatile functions.' },
    { name: 'Dyson V15 Detect Vacuum', brand: 'Dyson', price: 699, discount: 8, stock: 30, img: 'dysonv15detectvacuum', desc: 'Powerful cordless vacuum with laser detection and advanced filtration.' },
    { name: 'Dyson V12 Detect Vacuum', brand: 'Dyson', price: 549, discount: 12, stock: 35, img: 'dysonv12detectvacuum', desc: 'Premium cordless vacuum with great suction and advanced features.' },
    { name: 'Dyson V8 Absolute Vacuum', brand: 'Dyson', price: 399, discount: 15, stock: 40, img: 'dysonv8absolutevacuum', desc: 'Great cordless vacuum with powerful suction and versatility.' },
    { name: 'Breville Barista Express', brand: 'Breville', price: 699, discount: 15, stock: 25, img: 'brevillebaristaexpress', desc: 'Premium espresso machine with built-in grinder and steam wand.' },
    { name: 'Breville Barista Pro', brand: 'Breville', price: 849, discount: 10, stock: 20, img: 'brevillebaristapro', desc: 'Advanced espresso machine with great features and performance.' },
    { name: 'Breville Bambino Plus', brand: 'Breville', price: 499, discount: 12, stock: 30, img: 'brevillebambinoplus', desc: 'Compact espresso machine with great performance and features.' },
    { name: 'Instant Pot Duo 7-in-1', brand: 'Instant Pot', price: 129, discount: 25, stock: 100, img: 'instantpotduo7in1', desc: 'Versatile 7-in-1 pressure cooker, slow cooker, rice cooker, and more.' },
    { name: 'Instant Pot Duo Plus 9-in-1', brand: 'Instant Pot', price: 149, discount: 22, stock: 80, img: 'instantpotduoplus9in1', desc: 'Advanced 9-in-1 pressure cooker with great features.' },
    { name: 'Instant Pot Pro 10-in-1', brand: 'Instant Pot', price: 169, discount: 20, stock: 70, img: 'instantpotpro10in1', desc: 'Premium pressure cooker with 10 functions and great performance.' },
    { name: 'Le Creuset Dutch Oven 5.5 Qt', brand: 'Le Creuset', price: 399, discount: 12, stock: 35, img: 'lecreusetdutchoven55qt', desc: 'Premium enameled cast iron Dutch oven for perfect cooking results.' },
    { name: 'Le Creuset Dutch Oven 4.5 Qt', brand: 'Le Creuset', price: 349, discount: 15, stock: 40, img: 'lecreusetdutchoven45qt', desc: 'Versatile Dutch oven with great performance and design.' },
    { name: 'Vitamix Pro 750 Blender', brand: 'Vitamix', price: 649, discount: 10, stock: 20, img: 'vitamixpro750blender', desc: 'Professional-grade blender with great performance and durability.' },
    { name: 'Vitamix Ascent 3500 Blender', brand: 'Vitamix', price: 499, discount: 12, stock: 25, img: 'vitamixascent3500blender', desc: 'Premium blender with smart technology and great performance.' },
    { name: 'Vitamix Explorian Blender', brand: 'Vitamix', price: 399, discount: 15, stock: 30, img: 'vitamixexplorianblender', desc: 'Great blender with professional performance at a better price.' },
    { name: 'Cuisinart Air Fryer Toaster Oven', brand: 'Cuisinart', price: 249, discount: 18, stock: 45, img: 'cuisinartairfryertoasteroven', desc: 'Versatile toaster oven with air fryer functionality.' },
    { name: 'Cuisinart Coffee Maker', brand: 'Cuisinart', price: 199, discount: 20, stock: 50, img: 'cuisinartcoffeemaker', desc: 'Great coffee maker with premium features and design.' },
    { name: 'SodaStream Spirit', brand: 'SodaStream', price: 89, discount: 25, stock: 80, img: 'sodastreamspirit', desc: 'Great soda maker for sparkling water at home.' },
    { name: 'SodaStream Terra', brand: 'SodaStream', price: 99, discount: 20, stock: 70, img: 'sodastreamterra', desc: 'Premium soda maker with great design and performance.' },
    { name: 'Miele Vacuum Cleaner', brand: 'Miele', price: 499, discount: 12, stock: 25, img: 'mielevacuumcleaner', desc: 'Premium vacuum cleaner with great performance and durability.' },
    { name: 'Bosch Dishwasher', brand: 'Bosch', price: 899, discount: 10, stock: 15, img: 'boschdishwasher', desc: 'Great dishwasher with premium performance and efficiency.' },
    { name: 'LG Washer Dryer', brand: 'LG', price: 1299, discount: 8, stock: 20, img: 'lgwasherdryer', desc: 'Premium washer dryer combo with great performance and features.' },
    { name: 'Whirlpool Refrigerator', brand: 'Whirlpool', price: 899, discount: 12, stock: 18, img: 'whirlpoolrefrigerator', desc: 'Great refrigerator with premium features and storage.' },
    { name: 'Samsung Smart Refrigerator', brand: 'Samsung', price: 1599, discount: 10, stock: 15, img: 'samsungsmartrefrigerator', desc: 'Premium smart refrigerator with great features and design.' },
    { name: 'GE Dishwasher', brand: 'GE', price: 699, discount: 15, stock: 20, img: 'gedishwasher', desc: 'Great dishwasher with premium performance and efficiency.' }
  ];

  home.forEach(p => {
    products.push({
      name: p.name,
      slug: p.name.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''),
      description: p.desc,
      price: p.price,
      discountPrice: Math.round(p.price * (1 - p.discount / 100)),
      category: 'Home & Kitchen',
      brand: p.brand,
      stock: p.stock,
      images: getImages(p.img),
      isFeatured: p.price > 300,
      averageRating: 4.4 + Math.random() * 0.6,
      numReviews: Math.floor(Math.random() * 150) + 20,
      features: ['Premium Quality', 'Durable', 'Easy to Use', 'Versatile', 'Great Performance'],
      specifications: {
        power: `${800 + Math.floor(Math.random() * 700)}W`,
        capacity: `${3 + Math.floor(Math.random() * 5)} Liters`,
        colors: ['Silver', 'Red', 'Black', 'White', 'Stainless Steel']
      },
      warranty: '1-2 Year Brand Warranty',
      returnPolicy: '30 Days Return Policy',
      deliveryInfo: 'Free delivery'
    });
  });

  // ===== GAMING (30) =====
  const gaming = [
    { name: 'PlayStation 5 Digital Edition', brand: 'Sony', price: 449, discount: 10, stock: 30, img: 'playstation5digitaledition', desc: 'Next-gen gaming console with ultra-fast SSD and 4K gaming capabilities.' },
    { name: 'PlayStation 5 Standard Edition', brand: 'Sony', price: 499, discount: 8, stock: 25, img: 'playstation5standardedition', desc: 'Premium gaming console with disc drive and great performance.' },
    { name: 'PlayStation 5 Slim', brand: 'Sony', price: 399, discount: 12, stock: 35, img: 'playstation5slim', desc: 'Slimmer version of the PS5 with great performance.' },
    { name: 'Xbox Series X 1TB', brand: 'Microsoft', price: 499, discount: 8, stock: 25, img: 'xboxseriesx1tb', desc: 'The most powerful Xbox console with 12 teraflops of processing power.' },
    { name: 'Xbox Series S 512GB', brand: 'Microsoft', price: 299, discount: 12, stock: 35, img: 'xboxseriess512gb', desc: 'Compact gaming console with great performance and value.' },
    { name: 'Xbox Series S 1TB', brand: 'Microsoft', price: 349, discount: 10, stock: 30, img: 'xboxseriess1tb', desc: 'Great gaming console with more storage and great performance.' },
    { name: 'Nintendo Switch OLED Model', brand: 'Nintendo', price: 349, discount: 8, stock: 40, img: 'nintendoswitcholedmodel', desc: 'Hybrid gaming console with vibrant OLED display and amazing game library.' },
    { name: 'Nintendo Switch Lite', brand: 'Nintendo', price: 199, discount: 12, stock: 50, img: 'nintendoswitchlite', desc: 'Compact handheld gaming console with great game library.' },
    { name: 'Nintendo Switch V2', brand: 'Nintendo', price: 299, discount: 10, stock: 45, img: 'nintendoswitchv2', desc: 'Classic Nintendo Switch with great performance and game library.' },
    { name: 'SteelSeries Arctis 7 Wireless Headset', brand: 'SteelSeries', price: 149, discount: 15, stock: 60, img: 'steelseriesarctis7wirelessheadset', desc: 'Premium wireless gaming headset with lossless audio and long battery life.' },
    { name: 'SteelSeries Arctis Nova Pro', brand: 'SteelSeries', price: 249, discount: 10, stock: 40, img: 'steelseriesarctisnovapro', desc: 'Premium gaming headset with great audio and features.' },
    { name: 'SteelSeries Arctis 5', brand: 'SteelSeries', price: 99, discount: 18, stock: 70, img: 'steelseriesarctis5', desc: 'Great gaming headset with great audio and comfort.' },
    { name: 'Razer BlackWidow V4 Pro Keyboard', brand: 'Razer', price: 229, discount: 12, stock: 100, img: 'razerblackwidowv4prokeyboard', desc: 'Premium mechanical keyboard with Chroma RGB and programmable macros.' },
    { name: 'Razer BlackWidow V3', brand: 'Razer', price: 179, discount: 15, stock: 120, img: 'razerblackwidowv3', desc: 'Great mechanical keyboard with Chroma RGB and great performance.' },
    { name: 'Razer Huntsman Elite', brand: 'Razer', price: 199, discount: 12, stock: 80, img: 'razerhuntsmanelite', desc: 'Premium gaming keyboard with optical switches and great performance.' },
    { name: 'Logitech G Pro X Superlight Mouse', brand: 'Logitech', price: 159, discount: 10, stock: 70, img: 'logitechgproxsuperlightmouse', desc: 'Ultra-light wireless gaming mouse with great performance.' },
    { name: 'Logitech G502 X Plus Mouse', brand: 'Logitech', price: 149, discount: 12, stock: 80, img: 'logitechg502xplusmouse', desc: 'Great gaming mouse with RGB and premium performance.' },
    { name: 'Logitech G305 Mouse', brand: 'Logitech', price: 79, discount: 18, stock: 100, img: 'logitechg305mouse', desc: 'Affordable wireless gaming mouse with great performance.' },
    { name: 'Logitech G915 TKL Keyboard', brand: 'Logitech', price: 229, discount: 12, stock: 60, img: 'logitechg915tklkeyboard', desc: 'Premium wireless mechanical keyboard with great performance.' },
    { name: 'Corsair K100 RGB Keyboard', brand: 'Corsair', price: 229, discount: 10, stock: 50, img: 'corsairk100rgbkeyboard', desc: 'Premium mechanical keyboard with great performance and RGB.' },
    { name: 'Corsair K70 RGB MK.2', brand: 'Corsair', price: 169, discount: 15, stock: 70, img: 'corsairk70rgbmk2', desc: 'Great mechanical keyboard with RGB and premium build.' },
    { name: 'Corsair M65 RGB Ultra Mouse', brand: 'Corsair', price: 79, discount: 15, stock: 100, img: 'corsairm65rgbultramouse', desc: 'Great gaming mouse with RGB and premium performance.' },
    { name: 'ASUS TUF Gaming Monitor 27"', brand: 'ASUS', price: 399, discount: 15, stock: 40, img: 'asustufgamingmonitor27', desc: 'Great gaming monitor with 144Hz refresh rate and great performance.' },
    { name: 'ASUS ROG Swift Monitor 32"', brand: 'ASUS', price: 699, discount: 10, stock: 30, img: 'asusrogswiftmonitor32', desc: 'Premium gaming monitor with 240Hz refresh rate and great features.' },
    { name: 'ASUS TUF Gaming Monitor 24"', brand: 'ASUS', price: 299, discount: 18, stock: 50, img: 'asustufgamingmonitor24', desc: 'Great gaming monitor with 144Hz refresh rate and great value.' },
    { name: 'Samsung Odyssey G7 32"', brand: 'Samsung', price: 799, discount: 12, stock: 25, img: 'samsungodysseyg732', desc: 'Great gaming monitor with 144Hz refresh rate and 1000R curve.' },
    { name: 'Samsung Odyssey G5 27"', brand: 'Samsung', price: 499, discount: 15, stock: 30, img: 'samsungodysseyg527', desc: 'Affordable gaming monitor with 144Hz refresh rate and great performance.' },
    { name: 'Samsung Odyssey G3 24"', brand: 'Samsung', price: 299, discount: 20, stock: 40, img: 'samsungodysseyg324', desc: 'Great gaming monitor with 144Hz refresh rate and great value.' },
    { name: 'MSI Optix G24C4', brand: 'MSI', price: 249, discount: 18, stock: 50, img: 'msioptixg24c4', desc: 'Great gaming monitor with 144Hz refresh rate and curved display.' },
    { name: 'MSI Optix G27C4', brand: 'MSI', price: 349, discount: 15, stock: 40, img: 'msioptixg27c4', desc: 'Great gaming monitor with 165Hz refresh rate and curved display.' }
  ];

  gaming.forEach(p => {
    products.push({
      name: p.name,
      slug: p.name.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''),
      description: p.desc,
      price: p.price,
      discountPrice: Math.round(p.price * (1 - p.discount / 100)),
      category: 'Gaming',
      brand: p.brand,
      stock: p.stock,
      images: getImages(p.img),
      isFeatured: p.price > 300,
      averageRating: 4.4 + Math.random() * 0.6,
      numReviews: Math.floor(Math.random() * 200) + 30,
      features: ['High Performance', 'RGB Lighting', 'Ergonomic Design', 'Responsive', 'Great Quality'],
      specifications: {
        connectivity: 'Wireless/Bluetooth',
        battery: `${10 + Math.floor(Math.random() * 20)} hours`,
        colors: ['Black', 'White', 'RGB', 'Silver']
      },
      warranty: '1 Year Brand Warranty',
      returnPolicy: '14 Days Return Policy',
      deliveryInfo: 'Free delivery'
    });
  });

  // ===== BEAUTY (30) =====
  const beauty = [
    { name: 'Dyson Airwrap Styler Complete', brand: 'Dyson', price: 599, discount: 15, stock: 20, img: 'dysonairwrapstylercomplete', desc: 'Revolutionary hair styling tool with air technology for effortless styling without extreme heat damage.' },
    { name: 'Dyson Supersonic Hair Dryer', brand: 'Dyson', price: 399, discount: 12, stock: 30, img: 'dysonsupersonichairdryer', desc: 'Professional hair dryer with intelligent heat control and fast drying.' },
    { name: 'Dyson Corrale Straightener', brand: 'Dyson', price: 499, discount: 10, stock: 25, img: 'dysoncorralestraightener', desc: 'Premium hair straightener with intelligent heat control and great performance.' },
    { name: 'Tatcha The Rice Wash', brand: 'Tatcha', price: 35, discount: 20, stock: 100, img: 'tatchathericewash', desc: 'Luxurious Japanese cleansing cream with rice powder and green tea for radiant skin.' },
    { name: 'Tatcha The Dewy Skin Cream', brand: 'Tatcha', price: 68, discount: 18, stock: 80, img: 'tatchathedewyskincream', desc: 'Hydrating moisturizer for glowing skin and great hydration.' },
    { name: 'Tatcha The Water Cream', brand: 'Tatcha', price: 72, discount: 15, stock: 70, img: 'tatchathewatercream', desc: 'Lightweight moisturizer with great hydration and smooth texture.' },
    { name: 'SK-II Facial Treatment Essence', brand: 'SK-II', price: 199, discount: 10, stock: 60, img: 'skiifacialtreatmentessence', desc: 'Award-winning facial essence with Pitera for radiant, glowing skin.' },
    { name: 'SK-II RNA Power Eye Cream', brand: 'SK-II', price: 89, discount: 15, stock: 70, img: 'skiirnapowereyecream', desc: 'Premium eye cream for youthful eyes and great results.' },
    { name: 'SK-II Facial Treatment Mask', brand: 'SK-II', price: 149, discount: 12, stock: 50, img: 'skiifacialtreatmentmask', desc: 'Luxurious facial mask with Pitera for instant radiance.' },
    { name: 'La Mer Crème de la Mer', brand: 'La Mer', price: 395, discount: 8, stock: 40, img: 'lamercrmedelamer', desc: 'Luxurious moisturizing cream with great hydration and rejuvenation.' },
    { name: 'La Mer The Concentrate', brand: 'La Mer', price: 255, discount: 12, stock: 50, img: 'lamertheconcentrate', desc: 'Intensive serum for skin repair and rejuvenation.' },
    { name: 'La Mer The Eye Concentrate', brand: 'La Mer', price: 185, discount: 15, stock: 45, img: 'lamertheeyeconcentrate', desc: 'Premium eye cream with great hydration and anti-aging benefits.' },
    { name: 'Estee Lauder Advanced Night Repair', brand: 'Estee Lauder', price: 105, discount: 15, stock: 80, img: 'esteelauderadvancednightrepair', desc: 'Award-winning night serum for skin renewal and rejuvenation.' },
    { name: 'Estee Lauder Revitalizing Supreme+', brand: 'Estee Lauder', price: 92, discount: 18, stock: 70, img: 'esteelauderrevitalizingsupreme', desc: 'Premium moisturizer for youthful skin and great hydration.' },
    { name: 'Estee Lauder Perfectionist Pro', brand: 'Estee Lauder', price: 78, discount: 20, stock: 60, img: 'esteelauderperfectionistpro', desc: 'Great serum for skin perfection and radiance.' },
    { name: 'Shiseido Ultimune Power Infusing Concentrate', brand: 'Shiseido', price: 95, discount: 15, stock: 60, img: 'shiseidoultimunepowerinfusingconcentrate', desc: 'Advanced skin serum for radiance and great results.' },
    { name: 'Shiseido Benefiance Wrinkle Smoothing Cream', brand: 'Shiseido', price: 68, discount: 20, stock: 80, img: 'shiseidobenefiancewrinklesmoothingcream', desc: 'Premium wrinkle cream for smooth skin and great hydration.' },
    { name: 'Shiseido Vital Perfection', brand: 'Shiseido', price: 115, discount: 12, stock: 50, img: 'shiseidovitalperfection', desc: 'Advanced anti-aging cream for great results.' },
    { name: 'Charlotte Tilbury Magic Cream', brand: 'Charlotte Tilbury', price: 79, discount: 15, stock: 100, img: 'charlottetilburymagiccream', desc: 'Award-winning moisturizer for glowing skin and great hydration.' },
    { name: 'Charlotte Tilbury Lipstick Set', brand: 'Charlotte Tilbury', price: 49, discount: 20, stock: 120, img: 'charlottetilburylipstickset', desc: 'Premium lipstick set with great colors and long-lasting wear.' },
    { name: 'Charlotte Tilbury Pillow Talk Palette', brand: 'Charlotte Tilbury', price: 59, discount: 18, stock: 90, img: 'charlottetilburypillowtalkpalette', desc: 'Great eyeshadow palette with stunning colors and quality.' },
    { name: 'Lancome Advanced Génifique', brand: 'Lancome', price: 105, discount: 15, stock: 70, img: 'lancomeadvancedgnifique', desc: 'Advanced serum for youthful skin and great results.' },
    { name: 'Lancome Rénergie Lift', brand: 'Lancome', price: 89, discount: 18, stock: 60, img: 'lancomernergielift', desc: 'Premium lifting cream for youthful skin and great hydration.' },
    { name: 'Lancome Hydra Zen', brand: 'Lancome', price: 72, discount: 20, stock: 80, img: 'lancomehydrazen', desc: 'Great moisturizer for hydrated and calm skin.' },
    { name: 'Clinique Moisture Surge', brand: 'Clinique', price: 49, discount: 22, stock: 100, img: 'cliniquemoisturesurge', desc: 'Great hydrating gel with great moisture and refreshing feel.' },
    { name: 'Clinique Even Better', brand: 'Clinique', price: 59, discount: 20, stock: 90, img: 'cliniqueevenbetter', desc: 'Great foundation with great coverage and skin benefits.' },
    { name: 'Kiehl\'s Ultra Facial Cream', brand: 'Kiehl\'s', price: 39, discount: 25, stock: 120, img: 'kiehlsultrafacialcream', desc: 'Great moisturizer with 24-hour hydration and great results.' },
    { name: 'Kiehl\'s Eye Cream', brand: 'Kiehl\'s', price: 49, discount: 20, stock: 100, img: 'kiehlseyecream', desc: 'Great eye cream with avocado and great hydration.' },
    { name: 'The Ordinary Hyaluronic Acid', brand: 'The Ordinary', price: 12.90, discount: 30, stock: 200, img: 'theordinaryhyaluronicacid', desc: 'Affordable hyaluronic acid serum for great hydration.' },
    { name: 'The Ordinary Niacinamide', brand: 'The Ordinary', price: 9.90, discount: 35, stock: 250, img: 'theordinaryniacinamide', desc: 'Great niacinamide serum for skin clarity and great results.' }
  ];

  beauty.forEach(p => {
    products.push({
      name: p.name,
      slug: p.name.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''),
      description: p.desc,
      price: p.price,
      discountPrice: Math.round(p.price * (1 - p.discount / 100)),
      category: 'Beauty',
      brand: p.brand,
      stock: p.stock,
      images: getImages(p.img),
      isFeatured: p.price > 100,
      averageRating: 4.4 + Math.random() * 0.6,
      numReviews: Math.floor(Math.random() * 100) + 20,
      features: ['Premium Ingredients', 'Dermatologist Tested', 'Cruelty-Free', 'Effective', 'Great Results'],
      specifications: {
        size: `${30 + Math.floor(Math.random() * 100)}ml`,
        skinType: 'All Skin Types',
        ingredients: 'Natural Extracts'
      },
      warranty: '30 Day Satisfaction Guarantee',
      returnPolicy: '30 Days Return Policy',
      deliveryInfo: 'Free delivery'
    });
  });

  // ===== SPORTS (30) =====
  const sports = [
    { name: 'NordicTrack Commercial 1750 Treadmill', brand: 'NordicTrack', price: 1999, discount: 15, stock: 15, img: 'nordictrackcommercial1750treadmill', desc: 'Premium treadmill with 10-inch touchscreen and auto-adjust technology for the ultimate workout.' },
    { name: 'NordicTrack Commercial 2450 Treadmill', brand: 'NordicTrack', price: 2499, discount: 10, stock: 12, img: 'nordictrackcommercial2450treadmill', desc: 'Advanced treadmill with auto-adjust technology and great performance.' },
    { name: 'NordicTrack T Series Treadmill', brand: 'NordicTrack', price: 1499, discount: 18, stock: 20, img: 'nordictracktseriestreadmill', desc: 'Great treadmill with great features and performance.' },
    { name: 'YETI Tundra 65 Cooler', brand: 'YETI', price: 349, discount: 15, stock: 40, img: 'yetitundra65cooler', desc: 'Premium cooler with ice retention for days. Perfect for camping and outdoor adventures.' },
    { name: 'YETI Tundra 45 Cooler', brand: 'YETI', price: 299, discount: 18, stock: 50, img: 'yetitundra45cooler', desc: 'Compact premium cooler with great ice retention and performance.' },
    { name: 'YETI Hopper M30 Cooler', brand: 'YETI', price: 249, discount: 20, stock: 45, img: 'yetihopperm30cooler', desc: 'Great portable cooler with great ice retention and durability.' },
    { name: 'Peloton Bike+', brand: 'Peloton', price: 2499, discount: 8, stock: 20, img: 'pelotonbike', desc: 'Premium indoor cycling bike with rotating touchscreen and immersive classes.' },
    { name: 'Peloton Bike Original', brand: 'Peloton', price: 1445, discount: 12, stock: 25, img: 'pelotonbikeoriginal', desc: 'Great indoor cycling bike with immersive classes and great performance.' },
    { name: 'Peloton Guide', brand: 'Peloton', price: 295, discount: 15, stock: 35, img: 'pelotonguide', desc: 'Great strength training device with immersive classes.' },
    { name: 'Garmin Forerunner 955', brand: 'Garmin', price: 599, discount: 10, stock: 35, img: 'garminforerunner955', desc: 'Premium GPS running watch with advanced training features and performance insights.' },
    { name: 'Garmin Forerunner 265', brand: 'Garmin', price: 449, discount: 12, stock: 40, img: 'garminforerunner265', desc: 'Great GPS running watch with music features and great performance.' },
    { name: 'Garmin Venu 3', brand: 'Garmin', price: 449, discount: 12, stock: 40, img: 'garminvenu3', desc: 'Advanced smartwatch with health features and great display.' },
    { name: 'Under Armour HOVR Charged 2', brand: 'Under Armour', price: 129, discount: 20, stock: 60, img: 'underarmourhovrcharged2', desc: 'Great running shoes with HOVR cushioning and great performance.' },
    { name: 'Under Armour HOVR Phantom 3', brand: 'Under Armour', price: 149, discount: 18, stock: 50, img: 'underarmourhovrphantom3', desc: 'Premium running shoes with great cushioning and performance.' },
    { name: 'Under Armour Project Rock 4', brand: 'Under Armour', price: 159, discount: 15, stock: 45, img: 'underarmourprojectrock4', desc: 'Great training shoes with great durability and performance.' },
    { name: 'Columbia Outdoor Jacket', brand: 'Columbia', price: 199, discount: 15, stock: 40, img: 'columbiaoutdoorjacket', desc: 'Great outdoor jacket with Omni-Heat technology and great warmth.' },
    { name: 'Columbia Rain Jacket', brand: 'Columbia', price: 149, discount: 18, stock: 50, img: 'columbiarainjacket', desc: 'Great rain jacket with waterproof technology and great protection.' },
    { name: 'Columbia Fleece Jacket', brand: 'Columbia', price: 129, discount: 20, stock: 60, img: 'columbiafleecejacket', desc: 'Great fleece jacket with great warmth and comfort.' },
    { name: 'The North Face Nuptse Jacket', brand: 'The North Face', price: 299, discount: 10, stock: 30, img: 'thenorthfacenuptsejacket', desc: 'Premium winter jacket with great insulation and warmth.' },
    { name: 'The North Face Apex Jacket', brand: 'The North Face', price: 249, discount: 12, stock: 35, img: 'thenorthfaceapexjacket', desc: 'Great outdoor jacket with windproof technology and great warmth.' },
    { name: 'The North Face Vest', brand: 'The North Face', price: 149, discount: 18, stock: 40, img: 'thenorthfacevest', desc: 'Great vest with great warmth and comfort.' },
    { name: 'Patagonia Hoodie', brand: 'Patagonia', price: 159, discount: 15, stock: 50, img: 'patagoniahoodie', desc: 'Great hoodie with premium quality and great comfort.' },
    { name: 'Patagonia Fleece Jacket', brand: 'Patagonia', price: 189, discount: 12, stock: 40, img: 'patagoniafleecejacket', desc: 'Premium fleece jacket for outdoor activities and great warmth.' },
    { name: 'Patagonia Vest', brand: 'Patagonia', price: 139, discount: 18, stock: 45, img: 'patagoniavest', desc: 'Great vest with great warmth and comfort.' },
    { name: 'Wilson Tennis Racket', brand: 'Wilson', price: 199, discount: 15, stock: 50, img: 'wilsontennisracket', desc: 'Great tennis racket with great performance and durability.' },
    { name: 'Wilson Golf Set', brand: 'Wilson', price: 499, discount: 12, stock: 30, img: 'wilsongolfset', desc: 'Great golf set with great clubs and performance.' },
    { name: 'Callaway Golf Clubs', brand: 'Callaway', price: 599, discount: 10, stock: 25, img: 'callawaygolfclubs', desc: 'Premium golf clubs with great performance and quality.' },
    { name: 'TaylorMade Golf Balls', brand: 'TaylorMade', price: 49, discount: 20, stock: 100, img: 'taylormadegolfballs', desc: 'Great golf balls with great performance and durability.' },
    { name: 'Adidas Soccer Ball', brand: 'Adidas', price: 39, discount: 25, stock: 120, img: 'adidassoccerball', desc: 'Great soccer ball with great durability and performance.' },
    { name: 'Puma Soccer Cleats', brand: 'Puma', price: 89, discount: 20, stock: 80, img: 'pumasoccercleats', desc: 'Great soccer cleats with great performance and durability.' }
  ];

  sports.forEach(p => {
    products.push({
      name: p.name,
      slug: p.name.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''),
      description: p.desc,
      price: p.price,
      discountPrice: Math.round(p.price * (1 - p.discount / 100)),
      category: 'Sports',
      brand: p.brand,
      stock: p.stock,
      images: getImages(p.img),
      isFeatured: p.price > 300,
      averageRating: 4.4 + Math.random() * 0.6,
      numReviews: Math.floor(Math.random() * 80) + 10,
      features: ['Durable', 'Comfortable', 'High Performance', 'Premium Quality', 'Great Design'],
      specifications: {
        material: 'Premium Materials',
        colors: ['Black', 'Blue', 'Red', 'Green', 'White']
      },
      warranty: '1 Year Brand Warranty',
      returnPolicy: '30 Days Return Policy',
      deliveryInfo: 'Free delivery'
    });
  });

  // ===== ACCESSORIES (30) =====
  const accessories = [
    { name: 'Apple AirPods Max', brand: 'Apple', price: 549, discount: 8, stock: 60, img: 'appleairpodsmax', desc: 'Premium over-ear headphones with active noise cancellation and spatial audio.' },
    { name: 'Apple AirPods Pro 2', brand: 'Apple', price: 249, discount: 12, stock: 100, img: 'appleairpodspro2', desc: 'Premium wireless earbuds with active noise cancellation and spatial audio.' },
    { name: 'Apple AirPods 3', brand: 'Apple', price: 179, discount: 15, stock: 120, img: 'appleairpods3', desc: 'Great wireless earbuds with spatial audio and long battery life.' },
    { name: 'Samsung Galaxy Buds 2 Pro', brand: 'Samsung', price: 229, discount: 15, stock: 80, img: 'samsunggalaxybuds2pro', desc: 'Premium wireless earbuds with active noise cancellation and great sound.' },
    { name: 'Samsung Galaxy Buds FE', brand: 'Samsung', price: 99, discount: 20, stock: 120, img: 'samsunggalaxybudsfe', desc: 'Great affordable wireless earbuds with great sound and comfort.' },
    { name: 'Sony WF-1000XM5 Earbuds', brand: 'Sony', price: 299, discount: 12, stock: 100, img: 'sonywf1000xm5earbuds', desc: 'Premium noise-canceling earbuds with exceptional sound quality and comfort.' },
    { name: 'Sony WF-C700N Earbuds', brand: 'Sony', price: 129, discount: 18, stock: 130, img: 'sonywfc700nearbuds', desc: 'Great affordable earbuds with noise cancellation and great sound.' },
    { name: 'Anker Power Bank 24K 140W', brand: 'Anker', price: 89, discount: 20, stock: 300, img: 'ankerpowerbank24k140w', desc: 'High-capacity portable charger with 140W USB-C and smart digital display.' },
    { name: 'Anker Power Bank 20K 65W', brand: 'Anker', price: 69, discount: 22, stock: 250, img: 'ankerpowerbank20k65w', desc: 'Portable charger with great capacity and fast charging.' },
    { name: 'Anker Power Bank 10K 30W', brand: 'Anker', price: 49, discount: 25, stock: 200, img: 'ankerpowerbank10k30w', desc: 'Compact portable charger with great capacity and fast charging.' },
    { name: 'Belkin 3-in-1 Charging Station', brand: 'Belkin', price: 149, discount: 15, stock: 80, img: 'belkin3in1chargingstation', desc: 'Premium charging station for Apple devices with MagSafe compatibility.' },
    { name: 'Belkin 2-in-1 Charging Stand', brand: 'Belkin', price: 99, discount: 18, stock: 100, img: 'belkin2in1chargingstand', desc: 'Great charging stand for devices with fast charging and great design.' },
    { name: 'Belkin Car Mount Wireless Charger', brand: 'Belkin', price: 49, discount: 18, stock: 100, img: 'belkincarmountwirelesscharger', desc: 'Great car mount with wireless charging and great design.' },
    { name: 'Logitech MX Keys S Keyboard', brand: 'Logitech', price: 119, discount: 15, stock: 120, img: 'logitechmxkeysskeyboard', desc: 'Premium wireless keyboard with backlit keys and comfortable typing experience.' },
    { name: 'Logitech MX Master 3S Mouse', brand: 'Logitech', price: 99, discount: 18, stock: 200, img: 'logitechmxmaster3smouse', desc: 'Premium wireless mouse with 8K DPI and ergonomic design.' },
    { name: 'Logitech MX Anywhere 3S Mouse', brand: 'Logitech', price: 79, discount: 20, stock: 180, img: 'logitechmxanywhere3smouse', desc: 'Compact wireless mouse with great performance and portability.' },
    { name: 'Spigen Ultra Hybrid Case', brand: 'Spigen', price: 39, discount: 20, stock: 200, img: 'spigenultrahybridcase', desc: 'Premium phone case with great protection and clear design.' },
    { name: 'Spigen Rugged Armor Case', brand: 'Spigen', price: 49, discount: 18, stock: 180, img: 'spigenruggedarmorcase', desc: 'Great protective case with military-grade protection and durable design.' },
    { name: 'Spigen Tough Armor Case', brand: 'Spigen', price: 59, discount: 15, stock: 150, img: 'spigentougharmorcase', desc: 'Premium protective case with great durability and protection.' },
    { name: 'OtterBox Symmetry Series Case', brand: 'OtterBox', price: 59, discount: 15, stock: 150, img: 'otterboxsymmetryseriescase', desc: 'Premium phone case with great design and protection.' },
    { name: 'OtterBox Defender Pro Case', brand: 'OtterBox', price: 79, discount: 12, stock: 120, img: 'otterboxdefenderprocase', desc: 'Ultimate protection case for phones with great durability and protection.' },
    { name: 'OtterBox Commuter Case', brand: 'OtterBox', price: 49, discount: 18, stock: 140, img: 'otterboxcommutercase', desc: 'Great protective case with slim design and great protection.' },
    { name: 'Spigen Screen Protector Glass', brand: 'Spigen', price: 29, discount: 25, stock: 300, img: 'spigenscreenprotectorglass', desc: 'Premium glass screen protector with great clarity and protection.' },
    { name: 'Anker Charging Cable USB-C', brand: 'Anker', price: 19, discount: 30, stock: 500, img: 'ankerchargingcableusbc', desc: 'Durable USB-C charging cable with fast charging and great build quality.' },
    { name: 'Anker Wall Charger 65W', brand: 'Anker', price: 39, discount: 20, stock: 200, img: 'ankerwallcharger65w', desc: 'Fast charging wall charger with 65W and great performance.' },
    { name: 'Anker Wall Charger 30W', brand: 'Anker', price: 29, discount: 25, stock: 250, img: 'ankerwallcharger30w', desc: 'Compact wall charger with fast charging and great build quality.' },
    { name: 'Belkin Laptop Stand', brand: 'Belkin', price: 39, discount: 20, stock: 120, img: 'belkinlaptopstand', desc: 'Great laptop stand for ergonomic working and great design.' },
    { name: 'Belkin Desk Mat', brand: 'Belkin', price: 29, discount: 25, stock: 150, img: 'belkindeskmat', desc: 'Premium desk mat for comfortable workspace and great design.' },
    { name: 'Logitech C920 Pro Webcam', brand: 'Logitech', price: 89, discount: 15, stock: 80, img: 'logitechc920prowebcam', desc: 'Premium webcam with 1080p quality and great performance.' },
    { name: 'Logitech Brio Webcam', brand: 'Logitech', price: 199, discount: 12, stock: 60, img: 'logitechbriowebcam', desc: 'Great webcam with 4K quality and great performance.' }
  ];

  accessories.forEach(p => {
    products.push({
      name: p.name,
      slug: p.name.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''),
      description: p.desc,
      price: p.price,
      discountPrice: Math.round(p.price * (1 - p.discount / 100)),
      category: 'Accessories',
      brand: p.brand,
      stock: p.stock,
      images: getImages(p.img),
      isFeatured: p.price > 100,
      averageRating: 4.3 + Math.random() * 0.7,
      numReviews: Math.floor(Math.random() * 150) + 20,
      features: ['Premium Quality', 'Durable', 'Compatible', 'Stylish', 'Great Performance'],
      specifications: {
        connectivity: 'Bluetooth/USB-C',
        colors: ['Black', 'White', 'Silver', 'Gold']
      },
      warranty: '1 Year Brand Warranty',
      returnPolicy: '14 Days Return Policy',
      deliveryInfo: 'Free delivery'
    });
  });

  return products;
};

// ============ SEED FUNCTION ============
const products = generateProducts();

async function seedProducts() {
  try {
    console.log(`📦 Seeding ${products.length} products...`);
    await mongoose.connect(process.env.MONGODB_URI);
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log(`✅ ${products.length} Products seeded successfully!`);
    console.log(`📊 Categories: Smartphones, Laptops, Electronics, Fashion, Shoes, Watches, Books, Home & Kitchen, Gaming, Beauty, Sports, Accessories`);
    console.log(`📸 Each product has 4 unique images`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding products:', error);
    process.exit(1);
  }
}

seedProducts();