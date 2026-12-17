#!/usr/bin/env node
/* Puts a game into the collection, or refreshes one that is already here.
   node add-game.mjs <folder with the game's index.html> <short-name>
   Copies the files to games/<short-name>, adds the "All games" button,
   and makes "Add to Home Screen" install JHgames instead of the single game. */
import {cpSync,existsSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
import {join,dirname,basename,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const here=dirname(fileURLToPath(import.meta.url)),[src,id]=process.argv.slice(2);
if(!src||!/^[a-z0-9-]+$/.test(id||'')||!existsSync(join(src,'index.html'))){console.error('Use: node add-game.mjs <game folder> <short-name>   (small letters, numbers and dashes)');process.exit(1)}
const out=join(here,'games',id);
if(resolve(src)!==out){rmSync(out,{recursive:true,force:true});cpSync(src,out,{recursive:true,filter:f=>!['.git','.nojekyll','node_modules'].includes(basename(f))})}
const page=join(out,'index.html');let h=readFileSync(page,'utf8');
h=h.replace(/<link rel="manifest"[^>]*>/,'<link rel="manifest" href="../../manifest.webmanifest">').replace(/<link rel="apple-touch-icon"[^>]*>/,'<link rel="apple-touch-icon" href="../../apple-touch-icon.png">')
 .replace(/(<meta name="apple-mobile-web-app-title" content=")[^"]*/,'$1JHgames')
 .replace(/<link[^>]*fonts\.googleapis\.com\/css2\?family=Pixelify[^>]*>/,"<style>@font-face{font-family:'Pixelify Sans';font-weight:500;src:url(../../shared/pixelify-sans-latin-500-normal.woff2)}@font-face{font-family:'Pixelify Sans';font-weight:700;src:url(../../shared/pixelify-sans-latin-700-normal.woff2)}</style>");
/* the platformers: let the All games button see and set pause */
if(!h.includes('get paused()'))h=h.replace('window.TOMB={','window.TOMB={get paused(){return paused},set paused(v){paused=v},');
if(!h.includes('shared/home.js')){const tag='<script src="../../shared/home.js"></script>\n',i=h.lastIndexOf('</body>');h=i<0?h+'\n'+tag:h.slice(0,i)+tag+h.slice(i)}
writeFileSync(page,h);rmSync(join(out,'manifest.webmanifest'),{force:true});
console.log('games/'+id+' is ready.'+(readFileSync(join(here,'games.js'),'utf8').includes("id: '"+id+"'")?'':' Now add its block to games.js and its pictures to /art.'));
