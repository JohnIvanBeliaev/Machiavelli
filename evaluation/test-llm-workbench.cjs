'use strict';
const assert=require('assert');
const path=require('path');
const {chromium}=require('playwright');

(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'});
  const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const target='file:///'+path.join(__dirname,'..','llm-workbench','index.html').replace(/\\/g,'/');
  await page.goto(target,{waitUntil:'load'});
  await page.waitForFunction(()=>document.querySelectorAll('#focus option').length>=6);
  assert((await page.locator('#focus option').count())>=6,'focus nodes missing');
  await page.click('#valid');
  assert.equal(await page.locator('#result strong').innerText(),'SUPPORTED');
  await page.click('#corrupt');
  assert.equal(await page.locator('#result strong').innerText(),'BLOCKED');
  assert((await page.locator('#checks li').allInnerTexts()).some(x=>x.includes('FAIL · numbers_supported')));
  for(const mode of ['contest','co_design']){
    await page.click(`button[data-mode="${mode}"]`);
    await page.click('#valid');
    assert.equal(await page.locator('#result strong').innerText(),'SUPPORTED',mode);
  }
  assert.deepStrictEqual(errors,[],'page errors: '+errors.join('; '));
  await page.screenshot({path:path.join(__dirname,'llm-workbench.png'),fullPage:true});
  await browser.close();
  console.log(JSON.stringify({status:'PASS',modes:3,supportedRelease:true,unsupportedNumberBlocked:true,fileProtocol:true}));
})().catch(e=>{console.error(e);process.exit(1)});
