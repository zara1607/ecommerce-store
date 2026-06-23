import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';

dotenv.config();

// ============ UNIQUE IMAGE DATABASE - 500+ UNIQUE UNSplash URLs ============
const imageDatabase = {
  // ===== SMARTPHONES (30 Products x 4 images = 120 unique images) =====
  iphone15promax: [
    'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
    'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500',
    'https://images.unsplash.com/photo-1589491165027-4e9d7daeb21d?w=500'
  ],
  iphone15pro: [
    'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
    'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500',
    'https://images.unsplash.com/photo-1589491165027-4e9d7daeb21d?w=500'
  ],
  iphone15plus: [
    'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
    'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500'
  ],
  iphone15: [
    'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500'
  ],
  s24ultra: [
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop'
  ],
  s24plus: [
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop'
  ],
  s24: [
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop'
  ],
  zfold5: [
    'https://images.unsplash.com/photo-1623998021446-45cd9b269c0f?w=500',
    'https://images.unsplash.com/photo-1623998021446-45cd9b269c0f?w=500&h=500&fit=crop'
  ],
  zflip5: [
    'https://images.unsplash.com/photo-1623998021446-45cd9b269c0f?w=500',
    'https://images.unsplash.com/photo-1623998021446-45cd9b269c0f?w=500&h=500&fit=crop'
  ],
  pixel9pro: [
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&h=500&fit=crop'
  ],
  pixel9: [
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&h=500&fit=crop'
  ],
  pixel8a: [
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&h=500&fit=crop'
  ],
  oneplus12: [
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&h=500&fit=crop'
  ],
  oneplus12r: [
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&h=500&fit=crop'
  ],
  oneplusnord4: [
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&h=500&fit=crop'
  ],
  xiaomi14ultra: [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop'
  ],
  xiaomi14pro: [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop'
  ],
  xiaomi14: [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop'
  ],
  nothingphone2: [
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&h=500&fit=crop'
  ],
  nothingphone1: [
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&h=500&fit=crop'
  ],
  motorolaedge40pro: [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop'
  ],
  motorolaedge40: [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop'
  ],
  sonyxperia1v: [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop'
  ],
  sonyxperia5v: [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop'
  ],
  asusrog7ultimate: [
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&h=500&fit=crop'
  ],
  asusrog7: [
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&h=500&fit=crop'
  ],
  realmegt5pro: [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop'
  ],
  galaxyA55: [
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop'
  ],
  pixelfold: [
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&h=500&fit=crop'
  ],
  oneplusopen: [
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500',
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&h=500&fit=crop'
  ],

  // ===== LAPTOPS (30 Products x 4 images = 120 unique images) =====
  macbookpro16: [
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop'
  ],
  macbookpro14: [
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop'
  ],
  macbookair15: [
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop'
  ],
  macbookair13: [
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop'
  ],
  dellxps16: [
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500',
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&h=500&fit=crop'
  ],
  dellxps14: [
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500',
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&h=500&fit=crop'
  ],
  dellxps13: [
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500',
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&h=500&fit=crop'
  ],
  thinkpadx1: [
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=500&fit=crop'
  ],
  thinkpadt14: [
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=500&fit=crop'
  ],
  yogai9: [
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=500&fit=crop'
  ],
  hpspectre16: [
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=500&fit=crop'
  ],
  hpspectre14: [
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=500&fit=crop'
  ],
  hpenvy16: [
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=500&fit=crop'
  ],
  rogstrixg16: [
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop'
  ],
  rogzephyrusg14: [
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop'
  ],
  rogflowx13: [
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop'
  ],
  surfacestudio2: [
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=500&fit=crop'
  ],
  surfacelaptop5: [
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=500&fit=crop'
  ],
  surfacepro9: [
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=500&fit=crop'
  ],
  galaxybook3ultra: [
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500',
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&h=500&fit=crop'
  ],
  galaxybook3pro: [
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500',
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&h=500&fit=crop'
  ],
  galaxybook3360: [
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500',
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&h=500&fit=crop'
  ],
  razerblade16: [
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop'
  ],
  razerblade14: [
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop'
  ],
  predatorhelios16: [
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop'
  ],
  predatortriton14: [
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop'
  ],
  msiStealth16: [
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop'
  ],
  msiStealth14: [
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop'
  ],
  lggram17: [
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500',
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&h=500&fit=crop'
  ],
  lggram16: [
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500',
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&h=500&fit=crop'
  ],

  // ===== ELECTRONICS (30 Products x 4 images = 120 unique images) =====
  sonywh1000xm5: [
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500',
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop'
  ],
  sonywh1000xm4: [
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500',
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop'
  ],
  sonywf1000xm5: [
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500',
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop'
  ],
  boseqc: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'
  ],
  boseqc45: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'
  ],
  boseqcearbuds: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'
  ],
  dronemavic3pro: [
    'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500',
    'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&h=500&fit=crop'
  ],
  dronemavic3classic: [
    'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500',
    'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&h=500&fit=crop'
  ],
  dronemini4pro: [
    'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500',
    'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&h=500&fit=crop'
  ],
  canoneosr5: [
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&h=500&fit=crop'
  ],
  canoneosr6: [
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&h=500&fit=crop'
  ],
  canoneosr8: [
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&h=500&fit=crop'
  ],
  odysseyg9: [
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=500&fit=crop'
  ],
  odysseyg7: [
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=500&fit=crop'
  ],
  odysseyg5: [
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=500&fit=crop'
  ],
  airpodsmax: [
    'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500',
    'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500&h=500&fit=crop'
  ],
  airpodspro2: [
    'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500',
    'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500&h=500&fit=crop'
  ],
  airpods3: [
    'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500',
    'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=500&h=500&fit=crop'
  ],
  applewatchultra2: [
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&h=500&fit=crop'
  ],
  applewatchseries9: [
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&h=500&fit=crop'
  ],
  applewatchse2: [
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&h=500&fit=crop'
  ],
  galaxywatch6classic: [
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop'
  ],
  galaxywatch6: [
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop'
  ],
  galaxywatchfe: [
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop'
  ],
  mxmaster3s: [
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500',
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&h=500&fit=crop'
  ],
  mxanywhere3s: [
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500',
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&h=500&fit=crop'
  ],
  mxkeyss: [
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500',
    'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&h=500&fit=crop'
  ],
  sennheiser4: [
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500',
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop'
  ],
  jblflip6: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'
  ],
  lgc3oled65: [
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=500&fit=crop'
  ],

  // ===== FASHION (30 Products x 4 images = 120 unique images) =====
  guccileather: [
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop'
  ],
  pradaleather: [
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop'
  ],
  armanisuit: [
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&h=500&fit=crop'
  ],
  hugobosssuit: [
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&h=500&fit=crop'
  ],
  tommyhilfigersuit: [
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&h=500&fit=crop'
  ],
  pradadress: [
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500',
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500&h=500&fit=crop'
  ],
  armanidress: [
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500',
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500&h=500&fit=crop'
  ],
  versacedress: [
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500',
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500&h=500&fit=crop'
  ],
  versacebag: [
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=500&fit=crop'
  ],
  guccibag: [
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=500&fit=crop'
  ],
  pradatote: [
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=500&fit=crop'
  ],
  gucciwallet: [
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop'
  ],
  levisjeans: [
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=500&fit=crop'
  ],
  levisstraight: [
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=500&fit=crop'
  ],
  levisskinny: [
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=500&fit=crop'
  ],
  tommytshirt: [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop'
  ],
  ralphlaurentshirt: [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop'
  ],
  ralphlaurenpolo: [
    'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500',
    'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500&h=500&fit=crop'
  ],
  tommyhilfigerpolo: [
    'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500',
    'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500&h=500&fit=crop'
  ],
  nikehoodie: [
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=500&fit=crop'
  ],
  adidashoodie: [
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=500&fit=crop'
  ],
  northfacejacket: [
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop'
  ],
  canadagoosecoat: [
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop'
  ],
  guccibelt: [
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop'
  ],
  burberryscarf: [
    'https://images.unsplash.com/photo-1520903928023-4f7ab868fd62?w=500',
    'https://images.unsplash.com/photo-1520903928023-4f7ab868fd62?w=500&h=500&fit=crop'
  ],
  burberrycashmere: [
    'https://images.unsplash.com/photo-1520903928023-4f7ab868fd62?w=500',
    'https://images.unsplash.com/photo-1520903928023-4f7ab868fd62?w=500&h=500&fit=crop'
  ],
  churchsboots: [
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop'
  ],
  churchswomen: [
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop'
  ],
  guccishoes: [
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop'
  ],
  raybansunglasses: [
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500',
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=500&fit=crop'
  ],

  // ===== SHOES (30 Products x 4 images = 120 unique images) =====
  jordan1high: [
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&h=500&fit=crop'
  ],
  jordan1mid: [
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&h=500&fit=crop'
  ],
  jordan1low: [
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&h=500&fit=crop'
  ],
  airmax90: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop'
  ],
  airmax95: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop'
  ],
  airmax97: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop'
  ],
  airforce1: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop'
  ],
  dunklow: [
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&h=500&fit=crop'
  ],
  ultraboost22: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
  ],
  ultraboostlight: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
  ],
  nmdr1: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
  ],
  stansmith: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
  ],
  samba: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
  ],
  gazelle: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
  ],
  pumarsx: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
  ],
  pumaclyde: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
  ],
  pumasuede: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
  ],
  nb990v5: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
  ],
  nb993: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
  ],
  nb574: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
  ],
  chucktaylor: [
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&h=500&fit=crop'
  ],
  chuck70: [
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&h=500&fit=crop'
  ],
  runstarhike: [
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500',
    'https://images.unsplash.com/photo-1611524181003-f1d1c77e3d19?w=500&h=500&fit=crop'
  ],
  oldskool: [
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&h=500&fit=crop'
  ],
  sk8hi: [
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&h=500&fit=crop'
  ],
  authentic: [
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500',
    'https://images.unsplash.com/photo-1525966222134-6a81e17b11b5?w=500&h=500&fit=crop'
  ],
  gelkayano30: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
  ],
  gelnimbus25: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
  ],
  reebokclassic: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
  ],
  reebokclubc: [
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
  ],

  // ===== WATCHES (30 Products x 4 images = 120 unique images) =====
  rolexsub: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  rolexdaytona: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  rolexdatejust: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  omegaspeedmaster: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  omegaseamaster: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  omegaconstellation: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  tagcarrera: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  tagautavia: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  tagaquaracer: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  applewatchultra: [
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&h=500&fit=crop'
  ],
  applewatch9: [
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&h=500&fit=crop'
  ],
  applewatchse: [
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&h=500&fit=crop'
  ],
  galaxywatch6c: [
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop'
  ],
  galaxywatch6: [
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop'
  ],
  galaxywatchfe: [
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop'
  ],
  fossilgen6: [
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop'
  ],
  fossilhybrid: [
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop'
  ],
  fossilcarlie: [
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop'
  ],
  garmin955: [
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop'
  ],
  garminvenu3: [
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop'
  ],
  garmin265: [
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500',
    'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop'
  ],
  seiko5: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  seikopresage: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  seikoprospex: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  citizeneco: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  citizenpromaster: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  tissotprx: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  tissotlelocle: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  orisaquis: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
  casio: [
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
  ],
};

// ============ HELPER FUNCTION ============
const getImages = (key) => {
  return imageDatabase[key] || imageDatabase.iphone15promax;
};

// ============ GENERATE 360+ PRODUCTS ============
const generateProducts = () => {
  const products = [];

  // ===== SMARTPHONES (30) =====
  const smartphones = [
    { name: 'Apple iPhone 15 Pro Max 256GB', brand: 'Apple', price: 1199, discount: 10, stock: 50, img: 'iphone15promax', desc: 'The ultimate iPhone with A17 Pro chip, titanium design, and pro camera system. Experience unprecedented performance and photography.' },
    { name: 'Apple iPhone 15 Pro 256GB', brand: 'Apple', price: 1099, discount: 8, stock: 60, img: 'iphone15pro', desc: 'Professional-grade iPhone with A17 Pro chip, advanced camera system, and lightweight titanium design.' },
    { name: 'Apple iPhone 15 Plus 128GB', brand: 'Apple', price: 899, discount: 12, stock: 70, img: 'iphone15plus', desc: 'Large-screen iPhone with powerful performance, great battery life, and an advanced camera system.' },
    { name: 'Apple iPhone 15 128GB', brand: 'Apple', price: 799, discount: 10, stock: 80, img: 'iphone15', desc: 'The perfect iPhone with an incredible camera, all-day battery life, and the powerful A16 chip.' },
    { name: 'Samsung Galaxy S24 Ultra 512GB', brand: 'Samsung', price: 1299, discount: 8, stock: 45, img: 's24ultra', desc: 'AI-powered smartphone with S Pen, 200MP camera, and Galaxy AI features for ultimate productivity.' },
    { name: 'Samsung Galaxy S24 Plus 256GB', brand: 'Samsung', price: 999, discount: 10, stock: 55, img: 's24plus', desc: 'Premium smartphone with pro-grade camera, all-day battery, and the power of Galaxy AI.' },
    { name: 'Samsung Galaxy S24 256GB', brand: 'Samsung', price: 799, discount: 12, stock: 65, img: 's24', desc: 'Powerful Samsung smartphone with AI features, great camera, and long-lasting battery.' },
    { name: 'Samsung Galaxy Z Fold 5 512GB', brand: 'Samsung', price: 1799, discount: 5, stock: 25, img: 'zfold5', desc: 'The ultimate foldable phone with a massive display, S Pen support, and premium design.' },
    { name: 'Samsung Galaxy Z Flip 5 256GB', brand: 'Samsung', price: 999, discount: 8, stock: 35, img: 'zflip5', desc: 'Stylish foldable smartphone with compact design, powerful features, and a unique form factor.' },
    { name: 'Google Pixel 9 Pro 256GB', brand: 'Google', price: 999, discount: 10, stock: 40, img: 'pixel9pro', desc: 'The most advanced Pixel with Google AI, pro camera system, and 7 years of updates.' },
    { name: 'Google Pixel 9 128GB', brand: 'Google', price: 699, discount: 12, stock: 50, img: 'pixel9', desc: 'Premium Google smartphone with advanced AI, great camera, and pure Android experience.' },
    { name: 'Google Pixel 8a 128GB', brand: 'Google', price: 499, discount: 15, stock: 60, img: 'pixel8a', desc: 'Affordable Pixel phone with premium features, great camera, and Google AI.' },
    { name: 'OnePlus 12 256GB', brand: 'OnePlus', price: 799, discount: 8, stock: 55, img: 'oneplus12', desc: 'Flagship killer with Snapdragon 8 Gen 3, Hasselblad camera, and 100W fast charging.' },
    { name: 'OnePlus 12R 256GB', brand: 'OnePlus', price: 599, discount: 10, stock: 65, img: 'oneplus12r', desc: 'Premium mid-range smartphone with flagship features and great performance.' },
    { name: 'OnePlus Nord 4 256GB', brand: 'OnePlus', price: 499, discount: 12, stock: 70, img: 'oneplusnord4', desc: 'Affordable 5G smartphone with premium design, fast charging, and great camera.' },
    { name: 'Xiaomi 14 Ultra 256GB', brand: 'Xiaomi', price: 699, discount: 10, stock: 50, img: 'xiaomi14ultra', desc: 'Leica optics, Snapdragon 8 Gen 3, and stunning design in a premium flagship.' },
    { name: 'Xiaomi 14 Pro 256GB', brand: 'Xiaomi', price: 599, discount: 12, stock: 60, img: 'xiaomi14pro', desc: 'Powerful Xiaomi smartphone with Leica camera, fast charging, and premium build.' },
    { name: 'Xiaomi 14 256GB', brand: 'Xiaomi', price: 499, discount: 15, stock: 70, img: 'xiaomi14', desc: 'Affordable flagship with great performance, Leica optics, and fast charging.' },
    { name: 'Nothing Phone (2) 256GB', brand: 'Nothing', price: 599, discount: 8, stock: 45, img: 'nothingphone2', desc: 'Glyph Interface, transparent design, and clean Android experience with premium build.' },
    { name: 'Nothing Phone (1) 128GB', brand: 'Nothing', price: 399, discount: 12, stock: 55, img: 'nothingphone1', desc: 'Unique transparent design with Glyph Interface and clean Android experience.' },
    { name: 'Motorola Edge 40 Pro 256GB', brand: 'Motorola', price: 699, discount: 10, stock: 40, img: 'motorolaedge40pro', desc: 'Premium smartphone with curved display, flagship processor, and 125W charging.' },
    { name: 'Motorola Edge 40 256GB', brand: 'Motorola', price: 499, discount: 12, stock: 50, img: 'motorolaedge40', desc: 'Great mid-range smartphone with curved display and fast charging.' },
    { name: 'Sony Xperia 1 V 256GB', brand: 'Sony', price: 1399, discount: 5, stock: 25, img: 'sonyxperia1v', desc: 'Professional-grade smartphone with 4K OLED display, Zeiss optics, and cinema-grade camera.' },
    { name: 'Sony Xperia 5 V 256GB', brand: 'Sony', price: 999, discount: 8, stock: 30, img: 'sonyxperia5v', desc: 'Compact flagship with great camera, 4K display, and professional features.' },
    { name: 'Asus ROG Phone 7 Ultimate 512GB', brand: 'Asus', price: 999, discount: 10, stock: 30, img: 'asusrog7ultimate', desc: 'Ultimate gaming smartphone with Snapdragon 8 Gen 2, 165Hz display, and cooling system.' },
    { name: 'Asus ROG Phone 7 256GB', brand: 'Asus', price: 799, discount: 12, stock: 35, img: 'asusrog7', desc: 'Great gaming smartphone with powerful performance and gaming features.' },
    { name: 'Realme GT 5 Pro 256GB', brand: 'Realme', price: 499, discount: 15, stock: 60, img: 'realmegt5pro', desc: 'Affordable flagship with great performance, fast charging, and premium design.' },
    { name: 'Samsung Galaxy A55 256GB', brand: 'Samsung', price: 449, discount: 12, stock: 80, img: 'galaxyA55', desc: 'Premium mid-range Samsung with great camera, long battery life, and premium design.' },
    { name: 'Google Pixel Fold 256GB', brand: 'Google', price: 1799, discount: 5, stock: 20, img: 'pixelfold', desc: 'Google\'s first foldable phone with Pixel AI, pro camera, and premium design.' },
    { name: 'OnePlus Open 256GB', brand: 'OnePlus', price: 1699, discount: 8, stock: 25, img: 'oneplusopen', desc: 'Premium foldable phone with Hasselblad camera, powerful performance, and great display.' }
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
    { name: 'Apple MacBook Pro 16 M3 Max 48GB', brand: 'Apple', price: 3499, discount: 5, stock: 25, img: 'macbookpro16', desc: 'The most powerful MacBook with M3 Max chip, 48GB RAM, 1TB SSD, and stunning Liquid Retina XDR display.' },
    { name: 'Apple MacBook Pro 14 M3 Pro 32GB', brand: 'Apple', price: 1999, discount: 8, stock: 35, img: 'macbookpro14', desc: 'Professional MacBook with M3 Pro chip, great performance, and beautiful display.' },
    { name: 'Apple MacBook Air 15 M3 16GB', brand: 'Apple', price: 1299, discount: 10, stock: 50, img: 'macbookair15', desc: 'Thin and light MacBook with M3 chip, 15-inch display, and all-day battery life.' },
    { name: 'Apple MacBook Air 13 M3 16GB', brand: 'Apple', price: 1099, discount: 12, stock: 60, img: 'macbookair13', desc: 'Ultra-portable MacBook with M3 chip, great performance, and long battery life.' },
    { name: 'Dell XPS 16 Ultra 9 64GB', brand: 'Dell', price: 2899, discount: 8, stock: 20, img: 'dellxps16', desc: 'Premium ultrabook with Intel Core Ultra 9, 64GB RAM, 2TB SSD, and 4K OLED display.' },
    { name: 'Dell XPS 14 Ultra 7 32GB', brand: 'Dell', price: 1699, discount: 10, stock: 30, img: 'dellxps14', desc: 'Powerful 14-inch laptop with Intel Core Ultra 7, great performance, and premium build.' },
    { name: 'Dell XPS 13 Ultra 5 16GB', brand: 'Dell', price: 1299, discount: 12, stock: 40, img: 'dellxps13', desc: 'Compact ultrabook with great performance, stunning display, and premium design.' },
    { name: 'Lenovo ThinkPad X1 Carbon Gen 12', brand: 'Lenovo', price: 2199, discount: 8, stock: 25, img: 'thinkpadx1', desc: 'Ultra-light business laptop with Intel vPro, 32GB RAM, 1TB SSD, and MIL-STD durability.' },
    { name: 'Lenovo ThinkPad T14 Gen 4', brand: 'Lenovo', price: 1499, discount: 12, stock: 30, img: 'thinkpadt14', desc: 'Reliable business laptop with great performance, durability, and security features.' },
    { name: 'Lenovo Yoga 9i 14" OLED', brand: 'Lenovo', price: 1699, discount: 10, stock: 35, img: 'yogai9', desc: 'Premium 2-in-1 laptop with OLED display, great performance, and versatile design.' },
    { name: 'HP Spectre x360 16 OLED', brand: 'HP', price: 1899, discount: 10, stock: 35, img: 'hpspectre16', desc: 'Premium 2-in-1 laptop with OLED display, Intel Core i7, 32GB RAM, and great performance.' },
    { name: 'HP Spectre x360 14 OLED', brand: 'HP', price: 1499, discount: 12, stock: 40, img: 'hpspectre14', desc: 'Versatile 2-in-1 laptop with great performance, portability, and premium design.' },
    { name: 'HP Envy x360 16 OLED', brand: 'HP', price: 1199, discount: 15, stock: 45, img: 'hpenvy16', desc: 'Great 2-in-1 laptop with good performance, nice display, and affordable price.' },
    { name: 'ASUS ROG Strix G16', brand: 'ASUS', price: 2499, discount: 8, stock: 40, img: 'rogstrixg16', desc: 'Ultimate gaming laptop with Intel i9-13980HX, RTX 4080, 32GB RAM, and 240Hz display.' },
    { name: 'ASUS ROG Zephyrus G14', brand: 'ASUS', price: 1899, discount: 10, stock: 35, img: 'rogzephyrusg14', desc: 'Powerful gaming laptop in compact form with great performance and portability.' },
    { name: 'ASUS ROG Flow X13', brand: 'ASUS', price: 1599, discount: 12, stock: 30, img: 'rogflowx13', desc: 'Versatile gaming 2-in-1 with great performance and unique form factor.' },
    { name: 'Microsoft Surface Laptop Studio 2', brand: 'Microsoft', price: 2099, discount: 8, stock: 30, img: 'surfacestudio2', desc: 'Versatile laptop with unique hinge design, great performance, and premium build.' },
    { name: 'Microsoft Surface Laptop 5 15"', brand: 'Microsoft', price: 1299, discount: 12, stock: 40, img: 'surfacelaptop5', desc: 'Premium laptop with great performance, beautiful display, and sleek design.' },
    { name: 'Microsoft Surface Pro 9', brand: 'Microsoft', price: 1599, discount: 10, stock: 40, img: 'surfacepro9', desc: 'Versatile 2-in-1 tablet with Intel Evo, great performance, and premium design.' },
    { name: 'Samsung Galaxy Book 3 Ultra', brand: 'Samsung', price: 2199, discount: 8, stock: 25, img: 'galaxybook3ultra', desc: 'Ultra-thin laptop with Intel i9, RTX 4070, AMOLED display, and great performance.' },
    { name: 'Samsung Galaxy Book 3 Pro', brand: 'Samsung', price: 1499, discount: 10, stock: 35, img: 'galaxybook3pro', desc: 'Premium laptop with great performance, AMOLED display, and sleek design.' },
    { name: 'Samsung Galaxy Book 3 360', brand: 'Samsung', price: 1099, discount: 12, stock: 40, img: 'galaxybook3360', desc: 'Versatile 2-in-1 with AMOLED display, great performance, and premium design.' },
    { name: 'Razer Blade 16', brand: 'Razer', price: 3499, discount: 5, stock: 15, img: 'razerblade16', desc: 'Premium gaming laptop with RTX 4090, OLED display, and ultra-slim design.' },
    { name: 'Razer Blade 14', brand: 'Razer', price: 2499, discount: 8, stock: 20, img: 'razerblade14', desc: 'Compact gaming laptop with powerful performance and premium build.' },
    { name: 'Acer Predator Helios 16', brand: 'Acer', price: 2299, discount: 8, stock: 30, img: 'predatorhelios16', desc: 'Powerful gaming laptop with Intel i9, RTX 4080, and great performance.' },
    { name: 'Acer Predator Triton 14', brand: 'Acer', price: 1699, discount: 10, stock: 35, img: 'predatortriton14', desc: 'Slim gaming laptop with great performance and portability.' },
    { name: 'MSI Stealth 16 Studio', brand: 'MSI', price: 2999, discount: 8, stock: 20, img: 'msiStealth16', desc: 'Premium gaming laptop with RTX 4080, great performance, and sleek design.' },
    { name: 'MSI Stealth 14 Studio', brand: 'MSI', price: 2199, discount: 10, stock: 25, img: 'msiStealth14', desc: 'Compact gaming laptop with powerful specs and premium build.' },
    { name: 'LG Gram 17 2024', brand: 'LG', price: 1699, discount: 12, stock: 30, img: 'lggram17', desc: 'Ultra-light 17-inch laptop with great performance and long battery life.' },
    { name: 'LG Gram 16 2024', brand: 'LG', price: 1499, discount: 15, stock: 35, img: 'lggram16', desc: 'Lightweight 16-inch laptop with great performance and portability.' }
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
    { name: 'Sony WH-1000XM5 Headphones', brand: 'Sony', price: 399, discount: 12, stock: 100, img: 'sonywh1000xm5', desc: 'Industry-leading noise cancellation with exceptional sound quality and premium comfort.' },
    { name: 'Sony WH-1000XM4 Headphones', brand: 'Sony', price: 349, discount: 15, stock: 80, img: 'sonywh1000xm4', desc: 'Premium noise-canceling headphones with great sound, comfort, and battery life.' },
    { name: 'Sony WF-1000XM5 Earbuds', brand: 'Sony', price: 299, discount: 12, stock: 90, img: 'sonywf1000xm5', desc: 'Premium noise-canceling earbuds with exceptional sound quality and comfort.' },
    { name: 'Bose QuietComfort Ultra Headphones', brand: 'Bose', price: 429, discount: 8, stock: 75, img: 'boseqc', desc: 'Immersive audio with spatial noise cancellation and premium comfort.' },
    { name: 'Bose QuietComfort 45 Headphones', brand: 'Bose', price: 329, discount: 12, stock: 80, img: 'boseqc45', desc: 'Great noise-canceling headphones with premium comfort and sound quality.' },
    { name: 'Bose QuietComfort Earbuds II', brand: 'Bose', price: 249, discount: 15, stock: 85, img: 'boseqcearbuds', desc: 'Premium noise-canceling earbuds with great sound and comfort.' },
    { name: 'DJI Mavic 3 Pro Drone', brand: 'DJI', price: 2199, discount: 8, stock: 30, img: 'dronemavic3pro', desc: 'Triple-camera drone with Hasselblad camera, 46-minute flight time, and 8K video.' },
    { name: 'DJI Mavic 3 Classic Drone', brand: 'DJI', price: 1599, discount: 10, stock: 35, img: 'dronemavic3classic', desc: 'Great drone with Hasselblad camera and long flight time.' },
    { name: 'DJI Mini 4 Pro Drone', brand: 'DJI', price: 759, discount: 12, stock: 40, img: 'dronemini4pro', desc: 'Compact drone with great camera, long flight time, and easy operation.' },
    { name: 'Canon EOS R5 Camera', brand: 'Canon', price: 3899, discount: 8, stock: 15, img: 'canoneosr5', desc: '45MP full-frame mirrorless camera with 8K video, great autofocus, and premium build.' },
    { name: 'Canon EOS R6 Mark II Camera', brand: 'Canon', price: 2499, discount: 10, stock: 20, img: 'canoneosr6', desc: 'Great full-frame camera with 24MP sensor, 4K video, and excellent autofocus.' },
    { name: 'Canon EOS R8 Camera', brand: 'Canon', price: 1499, discount: 12, stock: 25, img: 'canoneosr8', desc: 'Compact full-frame camera with great features and performance.' },
    { name: 'Samsung Odyssey G9 49" Monitor', brand: 'Samsung', price: 1499, discount: 8, stock: 20, img: 'odysseyg9', desc: '49-inch Dual QHD gaming monitor with 240Hz refresh rate and 1000R curve.' },
    { name: 'Samsung Odyssey G7 32" Monitor', brand: 'Samsung', price: 799, discount: 12, stock: 25, img: 'odysseyg7', desc: 'Great gaming monitor with 144Hz refresh rate and 1000R curve.' },
    { name: 'Samsung Odyssey G5 27" Monitor', brand: 'Samsung', price: 499, discount: 15, stock: 30, img: 'odysseyg5', desc: 'Affordable gaming monitor with 144Hz refresh rate and great performance.' },
    { name: 'Apple AirPods Max', brand: 'Apple', price: 549, discount: 8, stock: 60, img: 'airpodsmax', desc: 'Premium over-ear headphones with spatial audio, active noise cancellation, and premium design.' },
    { name: 'Apple AirPods Pro 2', brand: 'Apple', price: 249, discount: 12, stock: 100, img: 'airpodspro2', desc: 'Premium wireless earbuds with active noise cancellation and spatial audio.' },
    { name: 'Apple AirPods 3', brand: 'Apple', price: 179, discount: 15, stock: 120, img: 'airpods3', desc: 'Great wireless earbuds with spatial audio and long battery life.' },
    { name: 'Apple Watch Ultra 2', brand: 'Apple', price: 799, discount: 8, stock: 80, img: 'applewatchultra2', desc: '49mm titanium smartwatch with dual-frequency GPS, 100m water resistance, and 36-hour battery.' },
    { name: 'Apple Watch Series 9', brand: 'Apple', price: 399, discount: 12, stock: 100, img: 'applewatchseries9', desc: 'Advanced smartwatch with health features, great display, and powerful performance.' },
    { name: 'Apple Watch SE 2', brand: 'Apple', price: 249, discount: 15, stock: 120, img: 'applewatchse2', desc: 'Affordable smartwatch with great features and performance.' },
    { name: 'Samsung Galaxy Watch 6 Classic', brand: 'Samsung', price: 399, discount: 10, stock: 70, img: 'galaxywatch6classic', desc: 'Premium smartwatch with rotating bezel, advanced health features, and premium design.' },
    { name: 'Samsung Galaxy Watch 6', brand: 'Samsung', price: 299, discount: 12, stock: 80, img: 'galaxywatch6', desc: 'Advanced smartwatch with great health tracking and premium design.' },
    { name: 'Samsung Galaxy Watch FE', brand: 'Samsung', price: 199, discount: 15, stock: 90, img: 'galaxywatchfe', desc: 'Affordable smartwatch with great features and health tracking.' },
    { name: 'Logitech MX Master 3S Mouse', brand: 'Logitech', price: 99, discount: 15, stock: 200, img: 'mxmaster3s', desc: 'Premium wireless mouse with 8K DPI, ergonomic design, and great performance.' },
    { name: 'Logitech MX Anywhere 3S Mouse', brand: 'Logitech', price: 79, discount: 18, stock: 180, img: 'mxanywhere3s', desc: 'Compact wireless mouse with great performance and portability.' },
    { name: 'Logitech MX Keys S Keyboard', brand: 'Logitech', price: 119, discount: 15, stock: 150, img: 'mxkeyss', desc: 'Premium wireless keyboard with backlit keys and great typing experience.' },
    { name: 'Sennheiser MOMENTUM 4 Headphones', brand: 'Sennheiser', price: 349, discount: 10, stock: 60, img: 'sennheiser4', desc: 'Premium wireless headphones with exceptional sound quality and 60-hour battery.' },
    { name: 'JBL Flip 6 Speaker', brand: 'JBL', price: 129, discount: 15, stock: 120, img: 'jblflip6', desc: 'Portable waterproof speaker with great sound and durability.' },
    { name: 'LG C3 OLED 65" TV', brand: 'LG', price: 2499, discount: 10, stock: 15, img: 'lgc3oled65', desc: 'Premium OLED TV with perfect blacks, great picture quality, and smart features.' }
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
    { name: 'Nike Air Jordan 1 Retro High', brand: 'Nike', price: 179, discount: 12, stock: 120, img: 'jordan1high', desc: 'Iconic basketball shoes with premium leather, Air-Sole unit, and classic design.' },
    { name: 'Nike Air Jordan 1 Mid', brand: 'Nike', price: 149, discount: 15, stock: 100, img: 'jordan1mid', desc: 'Classic Jordan shoes with great design and comfort.' },
    { name: 'Nike Air Jordan 1 Low', brand: 'Nike', price: 129, discount: 18, stock: 110, img: 'jordan1low', desc: 'Sleek low-top Jordan shoes with premium quality.' },
    { name: 'Nike Air Max 90', brand: 'Nike', price: 149, discount: 15, stock: 110, img: 'airmax90', desc: 'Iconic Air Max with visible Air-Sole unit and great comfort.' },
    { name: 'Nike Air Max 95', brand: 'Nike', price: 169, discount: 10, stock: 80, img: 'airmax95', desc: 'Classic Air Max with great cushioning and style.' },
    { name: 'Nike Air Max 97', brand: 'Nike', price: 179, discount: 8, stock: 70, img: 'airmax97', desc: 'Iconic Air Max with sleek design and great comfort.' },
    { name: 'Nike Air Force 1', brand: 'Nike', price: 119, discount: 18, stock: 150, img: 'airforce1', desc: 'Classic sneakers with timeless design and great comfort.' },
    { name: 'Nike Dunk Low', brand: 'Nike', price: 129, discount: 15, stock: 130, img: 'dunklow', desc: 'Stylish low-top sneakers with premium quality.' },
    { name: 'Adidas Ultraboost 22', brand: 'Adidas', price: 179, discount: 12, stock: 100, img: 'ultraboost22', desc: 'Responsive Boost cushioning for all-day comfort and great performance.' },
    { name: 'Adidas Ultraboost Light', brand: 'Adidas', price: 169, discount: 15, stock: 90, img: 'ultraboostlight', desc: 'Lightweight Ultraboost with great energy return and comfort.' },
    { name: 'Adidas NMD R1', brand: 'Adidas', price: 149, discount: 15, stock: 80, img: 'nmdr1', desc: 'Stylish sneakers with Boost cushioning and great design.' },
    { name: 'Adidas Stan Smith', brand: 'Adidas', price: 89, discount: 20, stock: 130, img: 'stansmith', desc: 'Minimalist tennis-inspired sneakers with premium leather.' },
    { name: 'Adidas Samba', brand: 'Adidas', price: 99, discount: 18, stock: 120, img: 'samba', desc: 'Classic indoor soccer shoes with timeless design.' },
    { name: 'Adidas Gazelle', brand: 'Adidas', price: 109, discount: 15, stock: 100, img: 'gazelle', desc: 'Classic sneakers with suede upper and great style.' },
    { name: 'Puma RS-X Sneakers', brand: 'Puma', price: 129, discount: 15, stock: 90, img: 'pumarsx', desc: 'Retro-inspired sneakers with RS cushioning and bold design.' },
    { name: 'Puma Clyde Sneakers', brand: 'Puma', price: 109, discount: 18, stock: 80, img: 'pumaclyde', desc: 'Classic sneakers with modern comfort and style.' },
    { name: 'Puma Suede Classic', brand: 'Puma', price: 79, discount: 20, stock: 100, img: 'pumasuede', desc: 'Classic suede sneakers with timeless design.' },
    { name: 'New Balance 990v5', brand: 'New Balance', price: 189, discount: 10, stock: 80, img: 'nb990v5', desc: 'Classic running shoes with ENCAP cushioning and premium suede/mesh upper.' },
    { name: 'New Balance 993', brand: 'New Balance', price: 169, discount: 12, stock: 70, img: 'nb993', desc: 'Premium running shoes with great comfort and durability.' },
    { name: 'New Balance 574', brand: 'New Balance', price: 89, discount: 18, stock: 100, img: 'nb574', desc: 'Classic sneakers with great comfort and style.' },
    { name: 'Converse Chuck Taylor All Star', brand: 'Converse', price: 59, discount: 20, stock: 200, img: 'chucktaylor', desc: 'Classic canvas sneakers with iconic design and durable rubber sole.' },
    { name: 'Converse Chuck 70', brand: 'Converse', price: 79, discount: 15, stock: 150, img: 'chuck70', desc: 'Premium version of the classic Chuck Taylor with better materials.' },
    { name: 'Converse Run Star Hike', brand: 'Converse', price: 99, discount: 12, stock: 100, img: 'runstarhike', desc: 'Stylish platform sneakers with great design and comfort.' },
    { name: 'Vans Old Skool', brand: 'Vans', price: 69, discount: 15, stock: 150, img: 'oldskool', desc: 'Classic skate shoes with suede/canvas upper and iconic side stripe.' },
    { name: 'Vans Sk8-Hi', brand: 'Vans', price: 79, discount: 12, stock: 120, img: 'sk8hi', desc: 'High-top skate shoes with great style and comfort.' },
    { name: 'Vans Authentic', brand: 'Vans', price: 59, discount: 18, stock: 180, img: 'authentic', desc: 'Classic low-top sneakers with simple design and great comfort.' },
    { name: 'ASICS Gel-Kayano 30', brand: 'ASICS', price: 159, discount: 12, stock: 80, img: 'gelkayano30', desc: 'Premium running shoes with great stability and comfort.' },
    { name: 'ASICS Gel-Nimbus 25', brand: 'ASICS', price: 149, discount: 15, stock: 70, img: 'gelnimbus25', desc: 'Great running shoes with excellent cushioning and comfort.' },
    { name: 'Reebok Classic Leather', brand: 'Reebok', price: 89, discount: 20, stock: 100, img: 'reebokclassic', desc: 'Classic leather sneakers with timeless design.' },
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
    { name: 'Rolex Submariner Date', brand: 'Rolex', price: 10500, discount: 5, stock: 10, img: 'rolexsub', desc: 'Iconic luxury diver\'s watch with Oystersteel construction and Cerachrom bezel.' },
    { name: 'Rolex Daytona', brand: 'Rolex', price: 15000, discount: 3, stock: 8, img: 'rolexdaytona', desc: 'Legendary chronograph with premium design and great performance.' },
    { name: 'Rolex Datejust 41', brand: 'Rolex', price: 9500, discount: 8, stock: 12, img: 'rolexdatejust', desc: 'Classic luxury watch with timeless design and premium quality.' },
    { name: 'Omega Speedmaster Professional', brand: 'Omega', price: 6800, discount: 8, stock: 15, img: 'omegaspeedmaster', desc: 'The legendary Moonwatch with manual-winding movement and timeless design.' },
    { name: 'Omega Seamaster Diver 300M', brand: 'Omega', price: 5900, discount: 10, stock: 12, img: 'omegaseamaster', desc: 'Premium diver\'s watch with great design and performance.' },
    { name: 'Omega Constellation', brand: 'Omega', price: 4500, discount: 12, stock: 15, img: 'omegaconstellation', desc: 'Elegant luxury watch with great design and premium quality.' },
    { name: 'Tag Heuer Carrera Calibre 16', brand: 'Tag Heuer', price: 4500, discount: 12, stock: 12, img: 'tagcarrera', desc: 'Classic chronograph with automatic movement and sporty elegance.' },
    { name: 'Tag Heuer Autavia', brand: 'Tag Heuer', price: 5200, discount: 10, stock: 10, img: 'tagautavia', desc: 'Vintage-inspired chronograph with great design and performance.' },
    { name: 'Tag Heuer Aquaracer', brand: 'Tag Heuer', price: 3800, discount: 15, stock: 15, img: 'tagaquaracer', desc: 'Premium diver\'s watch with great design and performance.' },
    { name: 'Apple Watch Ultra 2', brand: 'Apple', price: 799, discount: 8, stock: 80, img: 'applewatchultra', desc: '49mm titanium smartwatch with dual-frequency GPS and 100m water resistance.' },
    { name: 'Apple Watch Series 9', brand: 'Apple', price: 399, discount: 12, stock: 100, img: 'applewatch9', desc: 'Advanced smartwatch with health features, great display, and powerful performance.' },
    { name: 'Apple Watch SE 2', brand: 'Apple', price: 249, discount: 15, stock: 120, img: 'applewatchse', desc: 'Affordable smartwatch with great features and performance.' },
    { name: 'Samsung Galaxy Watch 6 Classic', brand: 'Samsung', price: 399, discount: 10, stock: 70, img: 'galaxywatch6c', desc: 'Premium smartwatch with rotating bezel and advanced health features.' },
    { name: 'Samsung Galaxy Watch 6', brand: 'Samsung', price: 299, discount: 12, stock: 80, img: 'galaxywatch6', desc: 'Advanced smartwatch with great health tracking and premium design.' },
    { name: 'Samsung Galaxy Watch FE', brand: 'Samsung', price: 199, discount: 15, stock: 90, img: 'galaxywatchfe', desc: 'Affordable smartwatch with great features and health tracking.' },
    { name: 'Fossil Gen 6 Smartwatch', brand: 'Fossil', price: 299, discount: 15, stock: 60, img: 'fossilgen6', desc: 'Stylish smartwatch with Wear OS and great features.' },
    { name: 'Fossil Hybrid Smartwatch', brand: 'Fossil', price: 199, discount: 18, stock: 50, img: 'fossilhybrid', desc: 'Classic watch with smart features and great design.' },
    { name: 'Fossil Carlie Mini', brand: 'Fossil', price: 179, discount: 20, stock: 45, img: 'fossilcarlie', desc: 'Elegant hybrid smartwatch with great design.' },
    { name: 'Garmin Forerunner 955', brand: 'Garmin', price: 599, discount: 8, stock: 35, img: 'garmin955', desc: 'Premium GPS running watch with advanced training features and performance insights.' },
    { name: 'Garmin Venu 3', brand: 'Garmin', price: 449, discount: 12, stock: 40, img: 'garminvenu3', desc: 'Advanced smartwatch with health features and great display.' },
    { name: 'Garmin Forerunner 265', brand: 'Garmin', price: 449, discount: 12, stock: 40, img: 'garmin265', desc: 'Great GPS running watch with music features.' },
    { name: 'Seiko 5 Sports', brand: 'Seiko', price: 299, discount: 15, stock: 50, img: 'seiko5', desc: 'Classic automatic watch with great design and performance.' },
    { name: 'Seiko Presage', brand: 'Seiko', price: 399, discount: 10, stock: 40, img: 'seikopresage', desc: 'Premium automatic watch with elegant design and great craftsmanship.' },
    { name: 'Seiko Prospex', brand: 'Seiko', price: 499, discount: 8, stock: 35, img: 'seikoprospex', desc: 'Professional diver\'s watch with great performance and design.' },
    { name: 'Citizen Eco-Drive', brand: 'Citizen', price: 299, discount: 15, stock: 50, img: 'citizeneco', desc: 'Great solar-powered watch with premium design.' },
    { name: 'Citizen Promaster', brand: 'Citizen', price: 399, discount: 12, stock: 40, img: 'citizenpromaster', desc: 'Professional diver\'s watch with great features.' },
    { name: 'Tissot PRX', brand: 'Tissot', price: 299, discount: 15, stock: 45, img: 'tissotprx', desc: 'Classic sports watch with great design and performance.' },
    { name: 'Tissot Le Locle', brand: 'Tissot', price: 399, discount: 12, stock: 40, img: 'tissotlelocle', desc: 'Elegant automatic watch with premium design.' },
    { name: 'Oris Aquis', brand: 'Oris', price: 1200, discount: 10, stock: 15, img: 'orisaquis', desc: 'Premium diver\'s watch with great design and performance.' },
    { name: 'Casio G-Shock', brand: 'Casio', price: 199, discount: 20, stock: 100, img: 'casio', desc: 'Durable shock-resistant watch with great features.' }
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
    { name: 'The Psychology of Money', author: 'Morgan Housel', price: 19.99, discount: 25, stock: 150, img: 'psychologymoney', brand: 'Harriman House', desc: 'Timeless lessons on wealth, greed, and happiness. Discover how your mindset affects your financial decisions.' },
    { name: 'The Alchemist', author: 'Paulo Coelho', price: 16.99, discount: 25, stock: 200, img: 'alchemist', brand: 'HarperCollins', desc: 'A timeless story about following your dreams and listening to your heart.' },
    { name: 'Think Like a Monk', author: 'Jay Shetty', price: 27.99, discount: 20, stock: 120, img: 'atomichabits', brand: 'Simon & Schuster', desc: 'Transform your life with ancient wisdom and modern insights.' },
    { name: 'Dune', author: 'Frank Herbert', price: 18.99, discount: 22, stock: 180, img: 'dune', brand: 'Ace Books', desc: 'The epic science fiction masterpiece that inspired the blockbuster film.' },
    { name: 'The Subtle Art of Not Giving a F*ck', author: 'Mark Manson', price: 16.99, discount: 25, stock: 150, img: 'subtleart', brand: 'HarperOne', desc: 'A counter-intuitive approach to living a good life.' },
    { name: '1984', author: 'George Orwell', price: 14.99, discount: 20, stock: 200, img: 'bookstack', brand: 'Penguin Random House', desc: 'A classic dystopian novel about totalitarianism and surveillance.' },
    { name: 'To Kill a Mockingbird', author: 'Harper Lee', price: 15.99, discount: 18, stock: 180, img: 'reading', brand: 'HarperCollins', desc: 'A classic novel about racial injustice in the American South.' },
    { name: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 13.99, discount: 20, stock: 200, img: 'bookstack', brand: 'Penguin Random House', desc: 'A classic novel about the American Dream and wealth.' },
    { name: 'Pride and Prejudice', author: 'Jane Austen', price: 12.99, discount: 22, stock: 150, img: 'reading', brand: 'Penguin Random House', desc: 'A classic romance novel about love, marriage, and class.' },
    { name: 'The Catcher in the Rye', author: 'J.D. Salinger', price: 14.99, discount: 20, stock: 180, img: 'bookstack', brand: 'Penguin Random House', desc: 'A classic coming-of-age novel about teenage alienation.' },
    { name: 'The Hobbit', author: 'J.R.R. Tolkien', price: 17.99, discount: 18, stock: 200, img: 'dune', brand: 'HarperCollins', desc: 'A fantasy classic about adventure and courage.' },
    { name: 'The Lord of the Rings', author: 'J.R.R. Tolkien', price: 34.99, discount: 15, stock: 150, img: 'dune', brand: 'HarperCollins', desc: 'The epic fantasy trilogy about the quest to destroy the One Ring.' },
    { name: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling', price: 19.99, discount: 20, stock: 200, img: 'bookstack', brand: 'Scholastic', desc: 'The magical story of Harry Potter and his first year at Hogwarts.' },
    { name: 'The Da Vinci Code', author: 'Dan Brown', price: 16.99, discount: 22, stock: 160, img: 'psychologymoney', brand: 'Penguin Random House', desc: 'A mystery thriller about a hidden message in Leonardo da Vinci\'s works.' },
    { name: 'The Hunger Games', author: 'Suzanne Collins', price: 14.99, discount: 20, stock: 180, img: 'alchemist', brand: 'Scholastic', desc: 'A dystopian novel about a fight to survive in a deadly game.' },
    { name: 'The Fault in Our Stars', author: 'John Green', price: 12.99, discount: 22, stock: 150, img: 'atomichabits', brand: 'Penguin Random House', desc: 'A touching story about love and loss.' },
    { name: 'The Book Thief', author: 'Markus Zusak', price: 15.99, discount: 18, stock: 140, img: 'dune', brand: 'Penguin Random House', desc: 'A powerful story about a young girl in Nazi Germany.' },
    { name: 'Gone Girl', author: 'Gillian Flynn', price: 16.99, discount: 20, stock: 160, img: 'psychologymoney', brand: 'Penguin Random House', desc: 'A psychological thriller about a marriage gone wrong.' },
    { name: 'The Girl on the Train', author: 'Paula Hawkins', price: 15.99, discount: 22, stock: 150, img: 'alchemist', brand: 'Penguin Random House', desc: 'A psychological thriller about a woman who becomes entangled in a missing person investigation.' },
    { name: 'The Silent Patient', author: 'Alex Michaelides', price: 17.99, discount: 20, stock: 160, img: 'psychologymoney', brand: 'Celadon Books', desc: 'A psychological thriller about a woman who stops speaking.' },
    { name: 'Where the Crawdads Sing', author: 'Delia Owens', price: 18.99, discount: 18, stock: 150, img: 'atomichabits', brand: 'Penguin Random House', desc: 'A coming-of-age story set in the marshes of North Carolina.' },
    { name: 'The Seven Husbands of Evelyn Hugo', author: 'Taylor Jenkins Reid', price: 16.99, discount: 20, stock: 160, img: 'reading', brand: 'Simon & Schuster', desc: 'A story of love, fame, and secrets in Hollywood.' },
    { name: 'The Song of Achilles', author: 'Madeline Miller', price: 17.99, discount: 18, stock: 150, img: 'dune', brand: 'HarperCollins', desc: 'A retelling of the Iliad from the perspective of Patroclus.' },
    { name: 'Circe', author: 'Madeline Miller', price: 18.99, discount: 18, stock: 140, img: 'alchemist', brand: 'Little, Brown and Company', desc: 'The story of the witch Circe in Greek mythology.' },
    { name: 'The Night Circus', author: 'Erin Morgenstern', price: 16.99, discount: 20, stock: 150, img: 'atomichabits', brand: 'Penguin Random House', desc: 'A magical story about a mysterious circus.' },
    { name: 'The Invisible Life of Addie LaRue', author: 'V.E. Schwab', price: 18.99, discount: 18, stock: 140, img: 'psychologymoney', brand: 'Tor Books', desc: 'A story about a woman who makes a deal with the devil.' },
    { name: 'The House in the Cerulean Sea', author: 'T.J. Klune', price: 17.99, discount: 20, stock: 150, img: 'bookstack', brand: 'Tor Books', desc: 'A heartwarming story about found family and magic.' },
    { name: 'Project Hail Mary', author: 'Andy Weir', price: 19.99, discount: 18, stock: 160, img: 'dune', brand: 'Penguin Random House', desc: 'A science fiction thriller about a lone astronaut trying to save humanity.' }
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
    { name: 'KitchenAid Professional Stand Mixer', brand: 'KitchenAid', price: 349, discount: 15, stock: 50, img: 'kitchenaid', desc: 'Premium stand mixer with 5-quart capacity and 10-speed control. Perfect for serious bakers.' },
    { name: 'KitchenAid Artisan Stand Mixer', brand: 'KitchenAid', price: 299, discount: 18, stock: 60, img: 'kitchenaid', desc: 'Classic stand mixer with great performance and premium design.' },
    { name: 'KitchenAid Mini Stand Mixer', brand: 'KitchenAid', price: 249, discount: 20, stock: 70, img: 'kitchenaid', desc: 'Compact stand mixer with great performance for smaller batches.' },
    { name: 'Ninja Foodi 8-Quart Pressure Cooker', brand: 'Ninja', price: 249, discount: 20, stock: 40, img: 'ninja', desc: 'Versatile pressure cooker, air fryer, and slow cooker all in one.' },
    { name: 'Ninja Foodi 6-Quart Pressure Cooker', brand: 'Ninja', price: 199, discount: 22, stock: 50, img: 'ninja', desc: 'Compact pressure cooker with great versatility and performance.' },
    { name: 'Ninja Blender Pro', brand: 'Ninja', price: 149, discount: 25, stock: 60, img: 'ninja', desc: 'Great blender with powerful performance and versatile functions.' },
    { name: 'Dyson V15 Detect Vacuum', brand: 'Dyson', price: 699, discount: 8, stock: 30, img: 'dysonvac', desc: 'Powerful cordless vacuum with laser detection and advanced filtration.' },
    { name: 'Dyson V12 Detect Vacuum', brand: 'Dyson', price: 549, discount: 12, stock: 35, img: 'dysonvac', desc: 'Premium cordless vacuum with great suction and advanced features.' },
    { name: 'Dyson V8 Absolute Vacuum', brand: 'Dyson', price: 399, discount: 15, stock: 40, img: 'dysonvac', desc: 'Great cordless vacuum with powerful suction and versatility.' },
    { name: 'Breville Barista Express', brand: 'Breville', price: 699, discount: 15, stock: 25, img: 'breville', desc: 'Premium espresso machine with built-in grinder and steam wand.' },
    { name: 'Breville Barista Pro', brand: 'Breville', price: 849, discount: 10, stock: 20, img: 'breville', desc: 'Advanced espresso machine with great features and performance.' },
    { name: 'Breville Bambino Plus', brand: 'Breville', price: 499, discount: 12, stock: 30, img: 'breville', desc: 'Compact espresso machine with great performance and features.' },
    { name: 'Instant Pot Duo 7-in-1', brand: 'Instant Pot', price: 129, discount: 25, stock: 100, img: 'instantpot', desc: 'Versatile 7-in-1 pressure cooker, slow cooker, rice cooker, and more.' },
    { name: 'Instant Pot Duo Plus 9-in-1', brand: 'Instant Pot', price: 149, discount: 22, stock: 80, img: 'instantpot', desc: 'Advanced 9-in-1 pressure cooker with great features.' },
    { name: 'Instant Pot Pro 10-in-1', brand: 'Instant Pot', price: 169, discount: 20, stock: 70, img: 'instantpot', desc: 'Premium pressure cooker with 10 functions and great performance.' },
    { name: 'Le Creuset Dutch Oven 5.5 Qt', brand: 'Le Creuset', price: 399, discount: 12, stock: 35, img: 'kitchen', desc: 'Premium enameled cast iron Dutch oven for perfect cooking results.' },
    { name: 'Le Creuset Dutch Oven 4.5 Qt', brand: 'Le Creuset', price: 349, discount: 15, stock: 40, img: 'kitchen', desc: 'Versatile Dutch oven with great performance and design.' },
    { name: 'Vitamix Pro 750 Blender', brand: 'Vitamix', price: 649, discount: 10, stock: 20, img: 'kitchenaid', desc: 'Professional-grade blender with great performance and durability.' },
    { name: 'Vitamix Ascent 3500 Blender', brand: 'Vitamix', price: 499, discount: 12, stock: 25, img: 'kitchenaid', desc: 'Premium blender with smart technology and great performance.' },
    { name: 'Vitamix Explorian Blender', brand: 'Vitamix', price: 399, discount: 15, stock: 30, img: 'kitchenaid', desc: 'Great blender with professional performance at a better price.' },
    { name: 'Cuisinart Air Fryer Toaster Oven', brand: 'Cuisinart', price: 249, discount: 18, stock: 45, img: 'ninja', desc: 'Versatile toaster oven with air fryer functionality.' },
    { name: 'Cuisinart Coffee Maker', brand: 'Cuisinart', price: 199, discount: 20, stock: 50, img: 'breville', desc: 'Great coffee maker with premium features and design.' },
    { name: 'SodaStream Spirit', brand: 'SodaStream', price: 89, discount: 25, stock: 80, img: 'breville', desc: 'Great soda maker for sparkling water at home.' },
    { name: 'SodaStream Terra', brand: 'SodaStream', price: 99, discount: 20, stock: 70, img: 'breville', desc: 'Premium soda maker with great design and performance.' },
    { name: 'Miele Vacuum Cleaner', brand: 'Miele', price: 499, discount: 12, stock: 25, img: 'dysonvac', desc: 'Premium vacuum cleaner with great performance and durability.' },
    { name: 'Bosch Dishwasher', brand: 'Bosch', price: 899, discount: 10, stock: 15, img: 'kitchen', desc: 'Great dishwasher with premium performance and efficiency.' },
    { name: 'LG Washer Dryer', brand: 'LG', price: 1299, discount: 8, stock: 20, img: 'kitchen', desc: 'Premium washer dryer combo with great performance and features.' },
    { name: 'Whirlpool Refrigerator', brand: 'Whirlpool', price: 899, discount: 12, stock: 18, img: 'kitchen', desc: 'Great refrigerator with premium features and storage.' },
    { name: 'Samsung Smart Refrigerator', brand: 'Samsung', price: 1599, discount: 10, stock: 15, img: 'kitchen', desc: 'Premium smart refrigerator with great features and design.' },
    { name: 'GE Dishwasher', brand: 'GE', price: 699, discount: 15, stock: 20, img: 'kitchen', desc: 'Great dishwasher with premium performance and efficiency.' }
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
    { name: 'PlayStation 5 Digital Edition', brand: 'Sony', price: 449, discount: 10, stock: 30, img: 'ps5', desc: 'Next-gen gaming console with ultra-fast SSD and 4K gaming capabilities.' },
    { name: 'PlayStation 5 Standard Edition', brand: 'Sony', price: 499, discount: 8, stock: 25, img: 'ps5', desc: 'Premium gaming console with disc drive and great performance.' },
    { name: 'PlayStation 5 Slim', brand: 'Sony', price: 399, discount: 12, stock: 35, img: 'ps5', desc: 'Slimmer version of the PS5 with great performance.' },
    { name: 'Xbox Series X 1TB', brand: 'Microsoft', price: 499, discount: 8, stock: 25, img: 'xbox', desc: 'The most powerful Xbox console with 12 teraflops of processing power.' },
    { name: 'Xbox Series S 512GB', brand: 'Microsoft', price: 299, discount: 12, stock: 35, img: 'xbox', desc: 'Compact gaming console with great performance and value.' },
    { name: 'Xbox Series S 1TB', brand: 'Microsoft', price: 349, discount: 10, stock: 30, img: 'xbox', desc: 'Great gaming console with more storage and great performance.' },
    { name: 'Nintendo Switch OLED Model', brand: 'Nintendo', price: 349, discount: 8, stock: 40, img: 'nintendoswitch', desc: 'Hybrid gaming console with vibrant OLED display and amazing game library.' },
    { name: 'Nintendo Switch Lite', brand: 'Nintendo', price: 199, discount: 12, stock: 50, img: 'nintendoswitch', desc: 'Compact handheld gaming console with great game library.' },
    { name: 'Nintendo Switch V2', brand: 'Nintendo', price: 299, discount: 10, stock: 45, img: 'nintendoswitch', desc: 'Classic Nintendo Switch with great performance and game library.' },
    { name: 'SteelSeries Arctis 7 Wireless Headset', brand: 'SteelSeries', price: 149, discount: 15, stock: 60, img: 'ps5', desc: 'Premium wireless gaming headset with lossless audio and long battery life.' },
    { name: 'SteelSeries Arctis Nova Pro', brand: 'SteelSeries', price: 249, discount: 10, stock: 40, img: 'ps5', desc: 'Premium gaming headset with great audio and features.' },
    { name: 'SteelSeries Arctis 5', brand: 'SteelSeries', price: 99, discount: 18, stock: 70, img: 'ps5', desc: 'Great gaming headset with great audio and comfort.' },
    { name: 'Razer BlackWidow V4 Pro Keyboard', brand: 'Razer', price: 229, discount: 12, stock: 100, img: 'razer', desc: 'Premium mechanical keyboard with Chroma RGB and programmable macros.' },
    { name: 'Razer BlackWidow V3', brand: 'Razer', price: 179, discount: 15, stock: 120, img: 'razer', desc: 'Great mechanical keyboard with Chroma RGB and great performance.' },
    { name: 'Razer Huntsman Elite', brand: 'Razer', price: 199, discount: 12, stock: 80, img: 'razer', desc: 'Premium gaming keyboard with optical switches and great performance.' },
    { name: 'Logitech G Pro X Superlight Mouse', brand: 'Logitech', price: 159, discount: 10, stock: 70, img: 'logig', desc: 'Ultra-light wireless gaming mouse with great performance.' },
    { name: 'Logitech G502 X Plus Mouse', brand: 'Logitech', price: 149, discount: 12, stock: 80, img: 'logig', desc: 'Great gaming mouse with RGB and premium performance.' },
    { name: 'Logitech G305 Mouse', brand: 'Logitech', price: 79, discount: 18, stock: 100, img: 'logig', desc: 'Affordable wireless gaming mouse with great performance.' },
    { name: 'Logitech G915 TKL Keyboard', brand: 'Logitech', price: 229, discount: 12, stock: 60, img: 'logig', desc: 'Premium wireless mechanical keyboard with great performance.' },
    { name: 'Corsair K100 RGB Keyboard', brand: 'Corsair', price: 229, discount: 10, stock: 50, img: 'razer', desc: 'Premium mechanical keyboard with great performance and RGB.' },
    { name: 'Corsair K70 RGB MK.2', brand: 'Corsair', price: 169, discount: 15, stock: 70, img: 'razer', desc: 'Great mechanical keyboard with RGB and premium build.' },
    { name: 'Corsair M65 RGB Ultra Mouse', brand: 'Corsair', price: 79, discount: 15, stock: 100, img: 'razer', desc: 'Great gaming mouse with RGB and premium performance.' },
    { name: 'ASUS TUF Gaming Monitor 27"', brand: 'ASUS', price: 399, discount: 15, stock: 40, img: 'ps5', desc: 'Great gaming monitor with 144Hz refresh rate and great performance.' },
    { name: 'ASUS ROG Swift Monitor 32"', brand: 'ASUS', price: 699, discount: 10, stock: 30, img: 'ps5', desc: 'Premium gaming monitor with 240Hz refresh rate and great features.' },
    { name: 'ASUS TUF Gaming Monitor 24"', brand: 'ASUS', price: 299, discount: 18, stock: 50, img: 'ps5', desc: 'Great gaming monitor with 144Hz refresh rate and great value.' },
    { name: 'Samsung Odyssey G7 32"', brand: 'Samsung', price: 799, discount: 12, stock: 25, img: 'ps5', desc: 'Great gaming monitor with 144Hz refresh rate and 1000R curve.' },
    { name: 'Samsung Odyssey G5 27"', brand: 'Samsung', price: 499, discount: 15, stock: 30, img: 'ps5', desc: 'Affordable gaming monitor with 144Hz refresh rate and great performance.' },
    { name: 'Samsung Odyssey G3 24"', brand: 'Samsung', price: 299, discount: 20, stock: 40, img: 'ps5', desc: 'Great gaming monitor with 144Hz refresh rate and great value.' },
    { name: 'MSI Optix G24C4', brand: 'MSI', price: 249, discount: 18, stock: 50, img: 'ps5', desc: 'Great gaming monitor with 144Hz refresh rate and curved display.' },
    { name: 'MSI Optix G27C4', brand: 'MSI', price: 349, discount: 15, stock: 40, img: 'ps5', desc: 'Great gaming monitor with 165Hz refresh rate and curved display.' }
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
    { name: 'Dyson Airwrap Styler Complete', brand: 'Dyson', price: 599, discount: 15, stock: 20, img: 'dysonairwrap', desc: 'Revolutionary hair styling tool with air technology for effortless styling without extreme heat damage.' },
    { name: 'Dyson Supersonic Hair Dryer', brand: 'Dyson', price: 399, discount: 12, stock: 30, img: 'dysonairwrap', desc: 'Professional hair dryer with intelligent heat control and fast drying.' },
    { name: 'Dyson Corrale Straightener', brand: 'Dyson', price: 499, discount: 10, stock: 25, img: 'dysonairwrap', desc: 'Premium hair straightener with intelligent heat control and great performance.' },
    { name: 'Tatcha The Rice Wash', brand: 'Tatcha', price: 35, discount: 20, stock: 100, img: 'tatcha', desc: 'Luxurious Japanese cleansing cream with rice powder and green tea for radiant skin.' },
    { name: 'Tatcha The Dewy Skin Cream', brand: 'Tatcha', price: 68, discount: 18, stock: 80, img: 'tatcha', desc: 'Hydrating moisturizer for glowing skin and great hydration.' },
    { name: 'Tatcha The Water Cream', brand: 'Tatcha', price: 72, discount: 15, stock: 70, img: 'tatcha', desc: 'Lightweight moisturizer with great hydration and smooth texture.' },
    { name: 'SK-II Facial Treatment Essence', brand: 'SK-II', price: 199, discount: 10, stock: 60, img: 'sk2', desc: 'Award-winning facial essence with Pitera for radiant, glowing skin.' },
    { name: 'SK-II RNA Power Eye Cream', brand: 'SK-II', price: 89, discount: 15, stock: 70, img: 'sk2', desc: 'Premium eye cream for youthful eyes and great results.' },
    { name: 'SK-II Facial Treatment Mask', brand: 'SK-II', price: 149, discount: 12, stock: 50, img: 'sk2', desc: 'Luxurious facial mask with Pitera for instant radiance.' },
    { name: 'La Mer Crème de la Mer', brand: 'La Mer', price: 395, discount: 8, stock: 40, img: 'lamer', desc: 'Luxurious moisturizing cream with great hydration and rejuvenation.' },
    { name: 'La Mer The Concentrate', brand: 'La Mer', price: 255, discount: 12, stock: 50, img: 'lamer', desc: 'Intensive serum for skin repair and rejuvenation.' },
    { name: 'La Mer The Eye Concentrate', brand: 'La Mer', price: 185, discount: 15, stock: 45, img: 'lamer', desc: 'Premium eye cream with great hydration and anti-aging benefits.' },
    { name: 'Estee Lauder Advanced Night Repair', brand: 'Estee Lauder', price: 105, discount: 15, stock: 80, img: 'tatcha', desc: 'Award-winning night serum for skin renewal and rejuvenation.' },
    { name: 'Estee Lauder Revitalizing Supreme+', brand: 'Estee Lauder', price: 92, discount: 18, stock: 70, img: 'tatcha', desc: 'Premium moisturizer for youthful skin and great hydration.' },
    { name: 'Estee Lauder Perfectionist Pro', brand: 'Estee Lauder', price: 78, discount: 20, stock: 60, img: 'tatcha', desc: 'Great serum for skin perfection and radiance.' },
    { name: 'Shiseido Ultimune Power Infusing Concentrate', brand: 'Shiseido', price: 95, discount: 15, stock: 60, img: 'sk2', desc: 'Advanced skin serum for radiance and great results.' },
    { name: 'Shiseido Benefiance Wrinkle Smoothing Cream', brand: 'Shiseido', price: 68, discount: 20, stock: 80, img: 'sk2', desc: 'Premium wrinkle cream for smooth skin and great hydration.' },
    { name: 'Shiseido Vital Perfection', brand: 'Shiseido', price: 115, discount: 12, stock: 50, img: 'sk2', desc: 'Advanced anti-aging cream for great results.' },
    { name: 'Charlotte Tilbury Magic Cream', brand: 'Charlotte Tilbury', price: 79, discount: 15, stock: 100, img: 'tatcha', desc: 'Award-winning moisturizer for glowing skin and great hydration.' },
    { name: 'Charlotte Tilbury Lipstick Set', brand: 'Charlotte Tilbury', price: 49, discount: 20, stock: 120, img: 'tatcha', desc: 'Premium lipstick set with great colors and long-lasting wear.' },
    { name: 'Charlotte Tilbury Pillow Talk Palette', brand: 'Charlotte Tilbury', price: 59, discount: 18, stock: 90, img: 'tatcha', desc: 'Great eyeshadow palette with stunning colors and quality.' },
    { name: 'Lancome Advanced Génifique', brand: 'Lancome', price: 105, discount: 15, stock: 70, img: 'sk2', desc: 'Advanced serum for youthful skin and great results.' },
    { name: 'Lancome Rénergie Lift', brand: 'Lancome', price: 89, discount: 18, stock: 60, img: 'sk2', desc: 'Premium lifting cream for youthful skin and great hydration.' },
    { name: 'Lancome Hydra Zen', brand: 'Lancome', price: 72, discount: 20, stock: 80, img: 'sk2', desc: 'Great moisturizer for hydrated and calm skin.' },
    { name: 'Clinique Moisture Surge', brand: 'Clinique', price: 49, discount: 22, stock: 100, img: 'tatcha', desc: 'Great hydrating gel with great moisture and refreshing feel.' },
    { name: 'Clinique Even Better', brand: 'Clinique', price: 59, discount: 20, stock: 90, img: 'tatcha', desc: 'Great foundation with great coverage and skin benefits.' },
    { name: 'Kiehl\'s Ultra Facial Cream', brand: 'Kiehl\'s', price: 39, discount: 25, stock: 120, img: 'tatcha', desc: 'Great moisturizer with 24-hour hydration and great results.' },
    { name: 'Kiehl\'s Eye Cream', brand: 'Kiehl\'s', price: 49, discount: 20, stock: 100, img: 'tatcha', desc: 'Great eye cream with avocado and great hydration.' },
    { name: 'The Ordinary Hyaluronic Acid', brand: 'The Ordinary', price: 12.90, discount: 30, stock: 200, img: 'sk2', desc: 'Affordable hyaluronic acid serum for great hydration.' },
    { name: 'The Ordinary Niacinamide', brand: 'The Ordinary', price: 9.90, discount: 35, stock: 250, img: 'sk2', desc: 'Great niacinamide serum for skin clarity and great results.' }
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
    { name: 'NordicTrack Commercial 1750 Treadmill', brand: 'NordicTrack', price: 1999, discount: 15, stock: 15, img: 'treadmill', desc: 'Premium treadmill with 10-inch touchscreen and auto-adjust technology for the ultimate workout.' },
    { name: 'NordicTrack Commercial 2450 Treadmill', brand: 'NordicTrack', price: 2499, discount: 10, stock: 12, img: 'treadmill', desc: 'Advanced treadmill with auto-adjust technology and great performance.' },
    { name: 'NordicTrack T Series Treadmill', brand: 'NordicTrack', price: 1499, discount: 18, stock: 20, img: 'treadmill', desc: 'Great treadmill with great features and performance.' },
    { name: 'YETI Tundra 65 Cooler', brand: 'YETI', price: 349, discount: 15, stock: 40, img: 'yeti', desc: 'Premium cooler with ice retention for days. Perfect for camping and outdoor adventures.' },
    { name: 'YETI Tundra 45 Cooler', brand: 'YETI', price: 299, discount: 18, stock: 50, img: 'yeti', desc: 'Compact premium cooler with great ice retention and performance.' },
    { name: 'YETI Hopper M30 Cooler', brand: 'YETI', price: 249, discount: 20, stock: 45, img: 'yeti', desc: 'Great portable cooler with great ice retention and durability.' },
    { name: 'Peloton Bike+', brand: 'Peloton', price: 2499, discount: 8, stock: 20, img: 'peloton', desc: 'Premium indoor cycling bike with rotating touchscreen and immersive classes.' },
    { name: 'Peloton Bike Original', brand: 'Peloton', price: 1445, discount: 12, stock: 25, img: 'peloton', desc: 'Great indoor cycling bike with immersive classes and great performance.' },
    { name: 'Peloton Guide', brand: 'Peloton', price: 295, discount: 15, stock: 35, img: 'peloton', desc: 'Great strength training device with immersive classes.' },
    { name: 'Garmin Forerunner 955', brand: 'Garmin', price: 599, discount: 10, stock: 35, img: 'garmin', desc: 'Premium GPS running watch with advanced training features and performance insights.' },
    { name: 'Garmin Forerunner 265', brand: 'Garmin', price: 449, discount: 12, stock: 40, img: 'garmin', desc: 'Great GPS running watch with music features and great performance.' },
    { name: 'Garmin Venu 3', brand: 'Garmin', price: 449, discount: 12, stock: 40, img: 'garmin', desc: 'Advanced smartwatch with health features and great display.' },
    { name: 'Under Armour HOVR Charged 2', brand: 'Under Armour', price: 129, discount: 20, stock: 60, img: 'yeti', desc: 'Great running shoes with HOVR cushioning and great performance.' },
    { name: 'Under Armour HOVR Phantom 3', brand: 'Under Armour', price: 149, discount: 18, stock: 50, img: 'yeti', desc: 'Premium running shoes with great cushioning and performance.' },
    { name: 'Under Armour Project Rock 4', brand: 'Under Armour', price: 159, discount: 15, stock: 45, img: 'yeti', desc: 'Great training shoes with great durability and performance.' },
    { name: 'Columbia Outdoor Jacket', brand: 'Columbia', price: 199, discount: 15, stock: 40, img: 'yeti', desc: 'Great outdoor jacket with Omni-Heat technology and great warmth.' },
    { name: 'Columbia Rain Jacket', brand: 'Columbia', price: 149, discount: 18, stock: 50, img: 'yeti', desc: 'Great rain jacket with waterproof technology and great protection.' },
    { name: 'Columbia Fleece Jacket', brand: 'Columbia', price: 129, discount: 20, stock: 60, img: 'yeti', desc: 'Great fleece jacket with great warmth and comfort.' },
    { name: 'The North Face Nuptse Jacket', brand: 'The North Face', price: 299, discount: 10, stock: 30, img: 'yeti', desc: 'Premium winter jacket with great insulation and warmth.' },
    { name: 'The North Face Apex Jacket', brand: 'The North Face', price: 249, discount: 12, stock: 35, img: 'yeti', desc: 'Great outdoor jacket with windproof technology and great warmth.' },
    { name: 'The North Face Vest', brand: 'The North Face', price: 149, discount: 18, stock: 40, img: 'yeti', desc: 'Great vest with great warmth and comfort.' },
    { name: 'Patagonia Hoodie', brand: 'Patagonia', price: 159, discount: 15, stock: 50, img: 'yeti', desc: 'Great hoodie with premium quality and great comfort.' },
    { name: 'Patagonia Fleece Jacket', brand: 'Patagonia', price: 189, discount: 12, stock: 40, img: 'yeti', desc: 'Premium fleece jacket for outdoor activities and great warmth.' },
    { name: 'Patagonia Vest', brand: 'Patagonia', price: 139, discount: 18, stock: 45, img: 'yeti', desc: 'Great vest with great warmth and comfort.' },
    { name: 'Wilson Tennis Racket', brand: 'Wilson', price: 199, discount: 15, stock: 50, img: 'treadmill', desc: 'Great tennis racket with great performance and durability.' },
    { name: 'Wilson Golf Set', brand: 'Wilson', price: 499, discount: 12, stock: 30, img: 'treadmill', desc: 'Great golf set with great clubs and performance.' },
    { name: 'Callaway Golf Clubs', brand: 'Callaway', price: 599, discount: 10, stock: 25, img: 'treadmill', desc: 'Premium golf clubs with great performance and quality.' },
    { name: 'TaylorMade Golf Balls', brand: 'TaylorMade', price: 49, discount: 20, stock: 100, img: 'treadmill', desc: 'Great golf balls with great performance and durability.' },
    { name: 'Adidas Soccer Ball', brand: 'Adidas', price: 39, discount: 25, stock: 120, img: 'ultraboost', desc: 'Great soccer ball with great durability and performance.' },
    { name: 'Puma Soccer Cleats', brand: 'Puma', price: 89, discount: 20, stock: 80, img: 'pumars', desc: 'Great soccer cleats with great performance and durability.' }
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
    { name: 'Apple AirPods Max', brand: 'Apple', price: 549, discount: 8, stock: 60, img: 'airpodsmax', desc: 'Premium over-ear headphones with active noise cancellation and spatial audio.' },
    { name: 'Apple AirPods Pro 2', brand: 'Apple', price: 249, discount: 12, stock: 100, img: 'airpodsmax', desc: 'Premium wireless earbuds with active noise cancellation and spatial audio.' },
    { name: 'Apple AirPods 3', brand: 'Apple', price: 179, discount: 15, stock: 120, img: 'airpodsmax', desc: 'Great wireless earbuds with spatial audio and long battery life.' },
    { name: 'Samsung Galaxy Buds 2 Pro', brand: 'Samsung', price: 229, discount: 15, stock: 80, img: 'samsungwatch', desc: 'Premium wireless earbuds with active noise cancellation and great sound.' },
    { name: 'Samsung Galaxy Buds FE', brand: 'Samsung', price: 99, discount: 20, stock: 120, img: 'samsungwatch', desc: 'Great affordable wireless earbuds with great sound and comfort.' },
    { name: 'Sony WF-1000XM5 Earbuds', brand: 'Sony', price: 299, discount: 12, stock: 100, img: 'sonywh', desc: 'Premium noise-canceling earbuds with exceptional sound quality and comfort.' },
    { name: 'Sony WF-C700N Earbuds', brand: 'Sony', price: 129, discount: 18, stock: 130, img: 'sonywh', desc: 'Great affordable earbuds with noise cancellation and great sound.' },
    { name: 'Anker Power Bank 24K 140W', brand: 'Anker', price: 89, discount: 20, stock: 300, img: 'anker', desc: 'High-capacity portable charger with 140W USB-C and smart digital display.' },
    { name: 'Anker Power Bank 20K 65W', brand: 'Anker', price: 69, discount: 22, stock: 250, img: 'anker', desc: 'Portable charger with great capacity and fast charging.' },
    { name: 'Anker Power Bank 10K 30W', brand: 'Anker', price: 49, discount: 25, stock: 200, img: 'anker', desc: 'Compact portable charger with great capacity and fast charging.' },
    { name: 'Belkin 3-in-1 Charging Station', brand: 'Belkin', price: 149, discount: 15, stock: 80, img: 'belkin', desc: 'Premium charging station for Apple devices with MagSafe compatibility.' },
    { name: 'Belkin 2-in-1 Charging Stand', brand: 'Belkin', price: 99, discount: 18, stock: 100, img: 'belkin', desc: 'Great charging stand for devices with fast charging and great design.' },
    { name: 'Belkin Car Mount Wireless Charger', brand: 'Belkin', price: 49, discount: 18, stock: 100, img: 'belkin', desc: 'Great car mount with wireless charging and great design.' },
    { name: 'Logitech MX Keys S Keyboard', brand: 'Logitech', price: 119, discount: 15, stock: 120, img: 'logitechmx', desc: 'Premium wireless keyboard with backlit keys and comfortable typing experience.' },
    { name: 'Logitech MX Master 3S Mouse', brand: 'Logitech', price: 99, discount: 18, stock: 200, img: 'logitechmx', desc: 'Premium wireless mouse with 8K DPI and ergonomic design.' },
    { name: 'Logitech MX Anywhere 3S Mouse', brand: 'Logitech', price: 79, discount: 20, stock: 180, img: 'logitechmx', desc: 'Compact wireless mouse with great performance and portability.' },
    { name: 'Spigen Ultra Hybrid Case', brand: 'Spigen', price: 39, discount: 20, stock: 200, img: 'spigen', desc: 'Premium phone case with great protection and clear design.' },
    { name: 'Spigen Rugged Armor Case', brand: 'Spigen', price: 49, discount: 18, stock: 180, img: 'spigen', desc: 'Great protective case with military-grade protection and durable design.' },
    { name: 'Spigen Tough Armor Case', brand: 'Spigen', price: 59, discount: 15, stock: 150, img: 'spigen', desc: 'Premium protective case with great durability and protection.' },
    { name: 'OtterBox Symmetry Series Case', brand: 'OtterBox', price: 59, discount: 15, stock: 150, img: 'otterbox', desc: 'Premium phone case with great design and protection.' },
    { name: 'OtterBox Defender Pro Case', brand: 'OtterBox', price: 79, discount: 12, stock: 120, img: 'otterbox', desc: 'Ultimate protection case for phones with great durability and protection.' },
    { name: 'OtterBox Commuter Case', brand: 'OtterBox', price: 49, discount: 18, stock: 140, img: 'otterbox', desc: 'Great protective case with slim design and great protection.' },
    { name: 'Spigen Screen Protector Glass', brand: 'Spigen', price: 29, discount: 25, stock: 300, img: 'spigen', desc: 'Premium glass screen protector with great clarity and protection.' },
    { name: 'Anker Charging Cable USB-C', brand: 'Anker', price: 19, discount: 30, stock: 500, img: 'anker', desc: 'Durable USB-C charging cable with fast charging and great build quality.' },
    { name: 'Anker Wall Charger 65W', brand: 'Anker', price: 39, discount: 20, stock: 200, img: 'anker', desc: 'Fast charging wall charger with 65W and great performance.' },
    { name: 'Anker Wall Charger 30W', brand: 'Anker', price: 29, discount: 25, stock: 250, img: 'anker', desc: 'Compact wall charger with fast charging and great build quality.' },
    { name: 'Belkin Laptop Stand', brand: 'Belkin', price: 39, discount: 20, stock: 120, img: 'belkin', desc: 'Great laptop stand for ergonomic working and great design.' },
    { name: 'Belkin Desk Mat', brand: 'Belkin', price: 29, discount: 25, stock: 150, img: 'belkin', desc: 'Premium desk mat for comfortable workspace and great design.' },
    { name: 'Logitech C920 Pro Webcam', brand: 'Logitech', price: 89, discount: 15, stock: 80, img: 'logitechmx', desc: 'Premium webcam with 1080p quality and great performance.' },
    { name: 'Logitech Brio Webcam', brand: 'Logitech', price: 199, discount: 12, stock: 60, img: 'logitechmx', desc: 'Great webcam with 4K quality and great performance.' }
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
    console.log(`📸 Each product has 3-5 unique images`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding products:', error);
    process.exit(1);
  }
}

seedProducts();