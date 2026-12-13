// Exercise the same structured-clone boundary as a browser Worker, with no DOM.
import test from 'node:test'
import assert from 'node:assert/strict'
import { Worker } from 'node:worker_threads'
import { build } from 'esbuild'
import { fileURLToPath } from 'node:url'
import { readFileSync } from 'node:fs'
import { decodeVectors } from '../../src/rays/vectors.js'

test('Worker transfers native arrays, invalid input and missing-root states',async()=>{
  const repo=new URL('../../',import.meta.url)
  const samples=JSON.parse(readFileSync(new URL('./e04-chief.json',import.meta.url)))
  const enrich=decodeVectors(readFileSync(new URL('data/rays/e04-vectors.bin',repo)))
  const f=enrich({...samples[1],runId:'E04',seq:78})
  const built=await build({stdin:{
    contents:"import {recheck} from './src/rays/recheck.js';oninput(f=>reply(recheck(f)))",
    resolveDir:fileURLToPath(repo)
  },platform:'browser',bundle:true,write:false,target:['es2020','safari15'],minify:true,format:'iife'})
  const source="const {parentPort}=require('node:worker_threads');"+
    "const oninput=cb=>parentPort.on('message',cb),reply=f=>parentPort.postMessage(f);\n"+built.outputFiles[0].text
  const worker=new Worker(source,{eval:true,execArgv:[]})
  function request(frame){
    return new Promise((resolve,reject)=>{
      const done=v=>{worker.off('error',bad);resolve(v)}
      const bad=e=>{worker.off('message',done);reject(e)}
      worker.once('message',done)
      worker.once('error',bad)
      worker.postMessage(frame)
    })
  }
  try{
    const frame=await request(f)
    assert.equal(frame.status,'overlimit')
    assert.equal(frame.valid,true)
    assert.equal(frame.passed,false)
    assert.equal(frame.fields[2].wafer.data.length,4096)
    assert.ok(Math.abs(frame.score-1.00137963)<1e-6)
    assert.equal((await request({})).status,'invalid')
    const missing=await request({...f,actual:{angle:.09}})
    assert.equal(missing.status,'missing-roots')
    assert.equal(missing.score,null)
    assert.equal(missing.valid,false)
    assert.equal((await request(f)).score,frame.score)
  }finally{
    await worker.terminate()
  }
})
