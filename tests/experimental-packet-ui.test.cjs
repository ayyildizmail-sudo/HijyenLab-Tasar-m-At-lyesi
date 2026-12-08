/* eslint-disable @typescript-eslint/no-require-imports */
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const code=fs.readFileSync('frontend/experimental-packet-ui.js','utf8');
test('unflagged ordinary app never loads diagnostic core or mounts a panel',()=>{const context={URLSearchParams,location:{search:''},document:new Proxy({},{get(){throw Error('ordinary route must not access DOM');}})};vm.createContext(context);vm.runInContext(code,context);});
test('diagnostic panel code never writes artwork, session or quote state',()=>{
 assert(!/state\.(logo|bg|processingResult|extractionApprovalRequired)\s*=/.test(code));assert(!/processingSession\.(commit|approve)|stageProcessingResult\(/.test(code));
});
