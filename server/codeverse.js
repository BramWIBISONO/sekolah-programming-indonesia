import sqlite3 from 'sqlite3';
import { initialActivity, stepActivity } from '../src/components/discover/activityEngine.ts';
import { fileURLToPath } from 'node:url';
import { worlds, actions, maxProgram, missionFor, simulateWorld, stageNames } from '../src/components/discover/codeverseWorlds.ts';

const aliasPattern = /^[a-z0-9_]{3,20}$/i;
export function registerCodeverse(app, filename = process.env.SPI_DB_PATH ? process.env.SPI_DB_PATH+'.codeverse.sqlite' : fileURLToPath(new URL('./codeverse.sqlite', import.meta.url))) {
  const db = new sqlite3.Database(filename);
  const execute = (sql, args = []) => new Promise((resolve, reject) =>
    db.run(sql, args, err => err ? reject(err) : resolve()));
  const rows = (sql, args) => new Promise((resolve, reject) =>
    db.all(sql, args, (err, records) => err ? reject(err) : resolve(records)));
  const ready = execute('CREATE TABLE IF NOT EXISTS best_scores (alias TEXT COLLATE NOCASE, game TEXT, level INTEGER, points INTEGER, PRIMARY KEY(alias, game, level))');
  ready.catch(err => console.error('Codeverse database:', err.message));
  const lookup = (alias,game) => rows('SELECT level, points FROM best_scores WHERE alias=? AND game=? ORDER BY level',[alias,game]);
  app.get('/api/codeverse/scores', async (req,res) => {
    const {username,game,mode} = req.query;
    if(typeof username!=='string'||!aliasPattern.test(username)||!worlds.some(w=>w.id===game)) return res.sendStatus(400);
    try { await ready; res.set('Cache-Control','no-store').json(await lookup(username,mode==='activity'?'activity/'+game:game)); }
    catch { res.status(503).json({error:'Penyimpanan belum tersedia.'}); }
  });
  app.post('/api/codeverse/scores',async(req,res)=>{
    const {username,game,level,program,mode}=req.body ?? {};
    const world=worlds.find(w=>w.id===game);
    const activity=mode==='activity';
    if(typeof username!=='string'||!aliasPattern.test(username)||!world||!Number.isInteger(level)||level<1||level>stageNames.length||
      !Array.isArray(program)||!program.length||program.length>(activity?96:maxProgram)||!program.every(a=>typeof a==='string' && (activity||Object.hasOwn(actions,a)))) return res.sendStatus(400);
    let won;
    if(activity){
      try { won=program.reduce((state,action)=>stepActivity(game,level-1,state,action),initialActivity(game,level-1)).won; }
      catch { return res.sendStatus(400); }
    } else won=simulateWorld(missionFor(world,level-1),program).at(-1).status==='win';
    if(!won)return res.status(422).json({error:'Misi belum selesai.'});
    const points=level*500-program.length*5;
    try {
      await ready;
      const recordGame=activity?'activity/'+game:game;
      await execute('INSERT INTO best_scores(alias,game,level,points) VALUES(?,?,?,?) ON CONFLICT(alias,game,level) DO UPDATE SET points=max(best_scores.points,excluded.points)',[username,recordGame,level,points]);
      res.json({points,best:await lookup(username,recordGame)});
    } catch { res.status(503).json({error:'Skor belum tersimpan.'}); }
  });
  return db;
}
