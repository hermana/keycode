"use strict";var X=Object.create;var x=Object.defineProperty;var Z=Object.getOwnPropertyDescriptor;var ee=Object.getOwnPropertyNames;var te=Object.getPrototypeOf,ie=Object.prototype.hasOwnProperty;var oe=(s,e)=>{for(var t in e)x(s,t,{get:e[t],enumerable:!0})},j=(s,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of ee(e))!ie.call(s,o)&&o!==t&&x(s,o,{get:()=>e[o],enumerable:!(i=Z(e,o))||i.enumerable});return s};var d=(s,e,t)=>(t=s!=null?X(te(s)):{},j(e||!s||!s.__esModule?x(t,"default",{value:s,enumerable:!0}):t,s)),se=s=>j(x({},"__esModule",{value:!0}),s);var ve={};oe(ve,{GreenhouseSection:()=>K,InventorySection:()=>N,activate:()=>ye,deactivate:()=>ge});module.exports=se(ve);var r=d(require("vscode")),J=d(require("fs")),T=d(require("path"));var $=d(require("vscode"));var p=[{key:"ctrl+shift+p",category:"Using VSCode",capital_key:"CTRL+SHIFT+P",command:"command_palette",commandId:"keycrop.growCommandPalette",description:"Show command palette",active:!0},{key:"ctrl+shift+k",category:"Editing",capital_key:"CTRL+SHIFT+K",command:"delete_current_line",commandId:"keycrop.growDeleteCurrentLine",description:"Delete current line",active:!1},{key:"ctrl+shift+\\",category:"Navigating Code",capital_key:"CTRL+SHIFT+\\",command:"jump_to_bracket",commandId:"keycrop.growJumpToBracket",description:"Jump to bracket",active:!1},{key:"ctrl+t",category:"Navigating Code",capital_key:"CTRL+T",command:"show_all_symbols",commandId:"keycrop.growShowAllSymbols",description:"Show all symbols",active:!1},{key:"ctrl+shift+o",category:"Navigating Code",capital_key:"CTRL+SHIFT+O",command:"go_to_symbol",commandId:"keycrop.growGoToSymbol",description:"Go to symbol",active:!1},{key:"ctrl+shift+m",category:"Debugging",capital_key:"CTRL+SHIFT+M",command:"view_problems",commandId:"keycrop.growViewProblems",description:"View problems",active:!1},{key:"ctrl+shift+l",category:"Multicursor",capital_key:"CTRL+SHIFT+L",command:"cursor_at_all_occurrences",commandId:"keycrop.growCursorAtAllOccurrences",description:"Add a cursor at all occurrences",active:!1},{key:"ctrl+shift+space",category:"IntelliSense",capital_key:"CTRL+SHIFT+SPACE",command:"trigger_parameter_hints",commandId:"keycrop.growTriggerParameterHints",description:"Trigger parameter hints",active:!0},{key:"ctrl+\\",category:"Using VSCode",capital_key:"CTRL+\\",command:"split_editor",commandId:"keycrop.growSplitEditor",description:"Split editor",active:!0},{key:"ctrl+shift+tab",category:"Using VSCode",capital_key:"CTRL+SHIFT+TAB",command:"open_last_used_editor_in_group",commandId:"keycrop.growOpenLastUsedEditorInGroup",description:"Open last used editor in group",active:!1},{key:"ctrl+`",category:"Terminal",capital_key:"CTRL+`",command:"toggle_terminal",commandId:"keycrop.growToggleTerminal",description:"Toggle terminal",active:!0},{key:"ctrl+shift+`",category:"Terminal",capital_key:"CTRL+SHIFT+`",command:"create_new_terminal",commandId:"keycrop.growCreateNewTerminal",description:"Create new terminal",active:!0},{key:"ctrl+g",category:"Navigating Code",capital_key:"CTRL+G",command:"go_to_line",commandId:"keycrop.growGoToLine",description:"Go to line",active:!0},{key:"ctrl+.",category:"Navigating Code",capital_key:"CTRL+.",command:"quick_fix",commandId:"keycrop.growQuickFix",description:"Quick Fix",active:!1},{key:"ctrl+shift+s",category:"Using VSCode",capital_key:"CTRL+SHIFT+S",command:"save_file_as",commandId:"keycrop.growSaveFileAs",description:"Save File As",active:!1},{key:"alt+up",category:"Editing",capital_key:"ALT+UP",command:"move_line_up",commandId:"keycrop.growMoveLineUp",description:"Move line up",active:!1},{key:"alt+down",category:"Editing",capital_key:"ALT+DOWN",command:"move_line_down",commandId:"keycrop.growMoveLineDown",description:"Move line down",active:!1},{key:"ctrl+l",category:"Editing",capital_key:"CTRL+L",command:"select_line",commandId:"keycrop.growSelectLine",description:"Select line",active:!1},{key:"shift+alt+i",category:"Multicursor",capital_key:"SHIFT+ALT+I",command:"insert_cursor_at_end_of_each_line_selected",commandId:"keycrop.growInsertCursorAtEndOfEachLineSelected",description:"Insert cursor at end of each line selected",active:!1},{key:"ctrl+shift+up",category:"Multicursor",capital_key:"CTRL+SHIFT+UP",command:"add_cursor_above",commandId:"keycrop.growInsertCursorAbove",description:"Add cursor above",active:!1},{key:"ctrl+shift+down",category:"Multicursor",capital_key:"CTRL+SHIFT+DOWN",command:"add_cursor_below",commandId:"keycrop.growInsertCursorBelow",description:"Add cursor below",active:!1},{key:"ctrl+space",category:"IntelliSense",capital_key:"CTRL+SPACE",command:"trigger_suggest",commandId:"keycrop.growTriggerSuggestions",description:"Trigger suggestions",active:!1},{key:"ctrl+k ctrl+i",category:"IntelliSense",capital_key:"CTRL+K CTRL+I",command:"show_hover",commandId:"keycrop.growShowHover",description:"Show hover with function details",active:!1},{key:"ctrl+k v",category:"Markdown",capital_key:"CTRL+K V",command:"open_markdown_side",commandId:"keycrop.growOpenMarkdownSide",description:"Open markdown to the side",active:!0},{key:"ctrl+shift+v",category:"Markdown",capital_key:"CTRL+SHIFT+V",command:"open_markdown_preview",commandId:"keycrop.growOpenMarkdownPreview",description:"Open markdown preview",active:!0},{key:"ctrl+h",category:"Search",capital_key:"CTRL+H",command:"replace",commandId:"keycrop.growReplace",description:"Replace",active:!0},{key:"shift+alt+down",category:"Editing",capital_key:"SHIFT+ALT+DOWN",command:"copy_line_below",commandId:"keycrop.growCopyLineBelow",description:"Copy line below",active:!1},{key:"shift+alt+up",category:"Editing",capital_key:"SHIFT+ALT+UP",command:"copy_line_above",commandId:"keycrop.growCopyLineAbove",description:"Copy line above",active:!1},{key:"ctrl+f",category:"Search",capital_key:"CTRL+F",command:"find",commandId:"keycrop.growFind",description:"Find",active:!0},{key:"shift+alt+right",category:"Editing",capital_key:"SHIFT+ALT+RIGHT",command:"expand_selection",commandId:"keycrop.growExpandSelection",description:"Expand selection",active:!1},{key:"shift+alt+left",category:"Editing",capital_key:"SHIFT+ALT+LEFT",command:"reduce_selection",commandId:"keycrop.growReduceSelection",description:"Reduce selection",active:!1},{key:"ctrl+shift+a",category:"Editing",capital_key:"CTRL+SHIFT+A",command:"toggle_block_comment",commandId:"keycrop.growToggleBlockComment",description:"Toggle block comment",active:!1},{key:"ctrl+c",category:"Editing",capital_key:"CTRL+C",command:"copy",commandId:"keycrop.growCopy",description:"Copy",active:!1},{key:"ctrl+v",category:"Editing",capital_key:"CTRL+V",command:"paste",commandId:"keycrop.growPaste",description:"Paste",active:!1},{key:"ctrl+]",category:"Editing",capital_key:"CTRL+]",command:"indent_line",commandId:"keycrop.growIndentLine",description:"Indent selection",active:!0},{key:"ctrl+[",category:"Editing",capital_key:"CTRL+[",command:"outdent_line",commandId:"keycrop.growOutdentLine",description:"Outdent selection",active:!0}],V=[{name:"Novice",minUses:1,className:"level-novice"},{name:"Apprentice",minUses:15,className:"level-apprentice"},{name:"Journeyman",minUses:30,className:"level-journeyman"},{name:"Expert",minUses:60,className:"level-expert"},{name:"Grandmaster",minUses:120,className:"level-grandmaster"}];var v=class{constructor(e,t){this.context=e;this.onViewEvent=t}send;postMessage(e){this.send?.(e)}attach(e){this.send=e}notifyViewEvent(e){this.onViewEvent?.(e)}};var L=class extends v{constructor(t,i,o){super(t,o);this.getHotkeyCounts=i}id="instructions";title="Mappings";onMessage(t){t.type==="init"&&this.postMessage({action:"update_counts",counts:this.getHotkeyCounts()})}getHtmlContent(t){let i=t.asWebviewUri($.Uri.joinPath(this.context.extensionUri,"dist/media","style.css")),o=p.filter(c=>c.active),a=[...new Set(o.map(c=>c.category))].map(c=>`<button class="category-btn" data-category="${c}">${c}</button>`).join(`
        `),g=o.map(c=>`<tr data-category="${c.category}" data-command="${c.command}"><td>${c.capital_key}</td><td>${c.description}</td><td class="use-count">0</td><td class="level-cell"></td></tr>`).join(`
                `);return`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link href="${i}" rel="stylesheet">
        <title>KeyCrop Mappings</title>
      </head>
      <body>
        <div id="generator-instructions">
          <div class="table-scroll">
            <table class="key-table">
              <thead>
                <tr>
                  <th>Hotkey</th>
                  <th>Description</th>
                  <th>Uses</th>
                  <th>Level</th>
                </tr>
              </thead>
              <tbody>
                ${g}
              </tbody>
            </table>
          </div>
          <div class="category-btn-row">
            ${a}
          </div>
        </div>
        <script>
          const vscode = acquireVsCodeApi();
          const LEVELS = ${JSON.stringify(V)};

          function levelFor(count) {
            let level = null;
            for (const l of LEVELS) {
              if (count >= l.minUses) { level = l; }
            }
            return level;
          }
          vscode.postMessage({ type: 'init' });

          window.addEventListener('message', (event) => {
            const message = event.data;
            if (message.action === 'update_counts') {
              Object.entries(message.counts).forEach(([cmd, count]) => {
                const row = document.querySelector('tr[data-command="' + cmd + '"]');
                if (!row) { return; }
                row.querySelector('.use-count').textContent = String(count);
                const level = levelFor(count);
                const cell = row.querySelector('.level-cell');
                cell.innerHTML = '';
                if (level) {
                  const badge = document.createElement('span');
                  badge.className = 'level-badge ' + level.className;
                  badge.textContent = level.name;
                  cell.appendChild(badge);
                }
              });
            }
          });

          const buttons = document.querySelectorAll('.category-btn');
          const rows = document.querySelectorAll('tbody tr');

          let activeCategory = null;

          buttons.forEach(btn => {
            btn.addEventListener('click', () => {
              const cat = btn.dataset.category;
              if (activeCategory === cat) {
                activeCategory = null;
                buttons.forEach(b => b.classList.remove('selected'));
                rows.forEach(r => r.style.display = '');
              } else {
                activeCategory = cat;
                buttons.forEach(b => b.classList.toggle('selected', b.dataset.category === cat));
                rows.forEach(r => {
                  r.style.display = r.dataset.category === cat ? '' : 'none';
                });
              }
            });
          });
        </script>
      </body>
      </html>
    `}};var G=d(require("vscode")),C=class{constructor(e,t,i){this.context=e;this.sections=t;this.onViewEvent=i}static viewType="keycrop.sidebar";resolveWebviewView(e){let t=e.webview;t.options={enableScripts:!0};for(let i of this.sections)i.attach(o=>t.postMessage({section:i.id,message:o}));this.onViewEvent?.("opened"),e.onDidChangeVisibility(()=>this.onViewEvent?.(e.visible?"opened":"closed")),e.onDidDispose(()=>{this.onViewEvent?.("closed"),this.sections.forEach(i=>i.attach(void 0))}),t.onDidReceiveMessage(i=>{let o=this.sections.find(n=>n.id===i.section);i.kind==="section"?o?.onMessage(i.message):i.kind==="clicked"&&o?.notifyViewEvent("clicked")}),t.html=this.getHtml(t)}getHtml(e){let t=n=>e.asWebviewUri(G.Uri.joinPath(this.context.extensionUri,"dist/media",n)),i={sections:this.sections.map(n=>({id:n.id,title:n.title,html:ne(n.getHtmlContent(e),n.id)}))},o=this.sections.map(n=>`
      <section class="kc-section" data-section="${n.id}">
        <div class="kc-section-title">${n.title}</div>
      </section>`).join("");return`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link href="${t("sidebar.css")}" rel="stylesheet">
        <title>KeyCrop</title>
      </head>
      <body>
        <div id="kc-sections">${o}
        </div>
        <script id="kc-layout" type="application/json">${JSON.stringify(i).replace(/</g,"\\u003c")}</script>
        <script src="${t("sidebar.js")}"></script>
      </body>
      </html>
    `}};function ne(s,e){let t=`<script>
  (function () {
    var SECTION = ${JSON.stringify(e)};
    window.acquireVsCodeApi = function () {
      return {
        postMessage: function (message) {
          window.parent.postMessage({ __keycropBridge: true, section: SECTION, message: message }, '*');
        },
        getState: function () { return undefined; },
        setState: function () {}
      };
    };
    window.addEventListener('click', function () {
      window.parent.postMessage({ __keycropBridge: true, section: SECTION, clicked: true }, '*');
    }, true);
    ['keydown', 'keyup'].forEach(function (type) {
      window.addEventListener(type, function (e) {
        var copy = new KeyboardEvent(type, {
          key: e.key, code: e.code, location: e.location, repeat: e.repeat,
          ctrlKey: e.ctrlKey, shiftKey: e.shiftKey, altKey: e.altKey, metaKey: e.metaKey,
          bubbles: true, cancelable: true
        });
        Object.defineProperty(copy, 'keyCode', { get: function () { return e.keyCode; } });
        Object.defineProperty(copy, 'which', { get: function () { return e.which; } });
        window.parent.dispatchEvent(copy);
        if (copy.defaultPrevented) { e.preventDefault(); }
      });
    });
  })();
  </script>`;return s.replace("<head>",`<head>${t}`)}var h={bean:{price:2,category:"vegetable",description:"A humble unassuming legume."},tomato:{price:2,category:"vegetable",description:"This crop has a wide variety of culinary uses."},broccoli:{price:2,category:"vegetable",description:"Nutritious"},chili:{price:2,category:"vegetable",description:"Spicy and flavorful."},lettuce:{price:2,category:"vegetable",description:"Great in salads"},rhubarb:{price:2,category:"vegetable",description:"The stalks are edible."},ivy:{price:25,category:"decorative",description:"A decorative ground cover."},jacaranda_tree:{price:25,category:"decorative",description:"A tree with purple leaves."},raspberry:{price:4,category:"fruit",description:"A sweet and tart fruit."},strawberry:{price:4,category:"fruit",description:"A sweet and juicy fruit."},watermelon:{price:4,category:"fruit",description:"Great with hotkeys in the summer."},glowberry:{price:50,category:"exotic",description:"Glowberries emit a soft bioluminescent hue."},bulbino:{price:50,category:"exotic",description:"A mysterious plant."},poison_cabbage:{price:50,category:"exotic",description:"Closely related to regular cabbage."},neon_mould:{price:50,category:"exotic",description:"Radioactive mould."}},f=Object.keys(h);function W(s){return s.replace(/_/g," ").replace(/\b\w/g,e=>e.toUpperCase())}function P(s){let e=h[s];return!e||e.category==="vegetable"}function w(s){return P(s)?0:h[s].price}var m=d(require("fs")),B=d(require("path"));var F=class s{constructor(e){this.filePath=e}plants=[];harvestedCounts=new Map;cookedFoodCounts=new Map;discoveredRecipes=new Set;harvestsByKey=new Map;money=0;get playerMoney(){return this.money}get allPlants(){return this.plants}get harvested(){return this.harvestedCounts}get cooked(){return this.cookedFoodCounts}get discovered(){return this.discoveredRecipes}get keyHarvests(){return this.harvestsByKey}hasHarvested(e){return this.harvestsByKey.has(e)}load(){if(this.plants=[],!!m.existsSync(this.filePath))try{let e=JSON.parse(m.readFileSync(this.filePath,"utf8")),t=e.plants??e;this.harvestedCounts=new Map(Object.entries(e.harvestedCounts??{})),this.cookedFoodCounts=new Map(Object.entries(e.cookedFoodCounts??{})),this.money=e.playerMoney??0,this.harvestsByKey=new Map(Object.entries(e.harvestsByKey??{})),this.discoveredRecipes=new Set([...e.discoveredRecipes??[],...this.cookedFoodCounts.keys()]);let i=new Map;for(let o of t){let n=i.get(o.key);(!n||!o.harvested&&n.harvested)&&i.set(o.key,{key:o.key,species:o.species,size:o.size,harvested:o.harvested,hotkey_uses:o.hotkey_uses})}this.plants=Array.from(i.values());for(let o of this.plants)o.harvested&&!this.harvestsByKey.has(o.key)&&this.harvestsByKey.set(o.key,1)}catch(e){console.error("Saved plants could not be loaded"),console.error(e),this.plants=[]}}save(){m.mkdirSync(B.dirname(this.filePath),{recursive:!0}),m.writeFileSync(this.filePath,JSON.stringify({plants:this.plants,harvestedCounts:Object.fromEntries(this.harvestedCounts),cookedFoodCounts:Object.fromEntries(this.cookedFoodCounts),discoveredRecipes:[...this.discoveredRecipes],harvestsByKey:Object.fromEntries(this.harvestsByKey),playerMoney:this.money}))}growingPlant(e){return this.plants.find(t=>t.key===e&&!t.harvested)}clearKey(e){this.plants=this.plants.filter(t=>t.key!==e)}plant(e,t){this.money-=w(t);let i={key:e,species:t,size:"start",harvested:!1,hotkey_uses:1};return this.plants.push(i),i}updateGrowth(e){for(let t of e){let i=this.plants.find(o=>o.key===t.key);i&&(i.size=t.size,i.hotkey_uses=t.hotkey_uses)}}harvest(e){let t=this.growingPlant(e);if(!t)return;let i=this.harvestedCounts.has(t.species),o=this.harvestedCounts.size;t.harvested=!0,this.harvestsByKey.set(e,(this.harvestsByKey.get(e)??0)+1),this.harvestedCounts.set(t.species,(this.harvestedCounts.get(t.species)??0)+1);let n=o<f.length&&this.harvestedCounts.size===f.length;return{species:t.species,alreadyOwned:i,completedAllSpecies:n}}sell(e,t,i){this.money+=e,t?s.decrement(this.harvestedCounts,t):i&&s.decrement(this.cookedFoodCounts,i)}cook(e,t){this.cookedFoodCounts.set(e,(this.cookedFoodCounts.get(e)??0)+1);for(let o of t)s.decrement(this.harvestedCounts,o);let i=!this.discoveredRecipes.has(e);return this.discoveredRecipes.add(e),i}static decrement(e,t){let i=e.get(t)??0;i<=1?e.delete(t):e.set(t,i-1)}};var k=d(require("fs"));var R=class s{constructor(e){this.filePath=e;if(k.existsSync(e))try{this.log=JSON.parse(k.readFileSync(e,"utf8"))}catch{this.log=[]}this.useCounts=s.countUses(this.log)}log=[];useCounts={};get counts(){return this.useCounts}record(e,t,i){let o=p.find(n=>n.command===e);this.log.push({hotkey:o?.capital_key??e,species:t,timestamp:new Date().toISOString(),file:i}),k.writeFileSync(this.filePath,JSON.stringify(this.log,null,2)),this.useCounts[e]=(this.useCounts[e]??0)+1}static countUses(e){let t=new Map(p.map(o=>[o.capital_key,o.command])),i={};for(let o of e){let n=t.get(o.hotkey)??o.hotkey;i[n]=(i[n]??0)+1}return i}};var b=d(require("fs")),A=class{constructor(e){this.filePath=e;if(b.existsSync(e))try{this.entries=JSON.parse(b.readFileSync(e,"utf8"))}catch{this.entries=[]}}entries=[];record(e,t){this.entries.push({view:e,event:t,timestamp:new Date().toISOString()}),b.writeFileSync(this.filePath,JSON.stringify(this.entries,null,2))}};var y=d(require("fs")),E=d(require("vscode")),re=6e4,ae=2e3,ce=2e3,de=/[\\/](\.git|__pycache__|node_modules|\.venv|venv)([\\/]|$)/,O=class{constructor(e){this.filePath=e;if(y.existsSync(e))try{this.entries=JSON.parse(y.readFileSync(e,"utf8"))}catch{this.entries=[]}this.disposables.push(E.workspace.onWillSaveTextDocument(i=>this.markSaved(i.document.uri)),E.workspace.onDidSaveTextDocument(i=>this.markSaved(i.uri)),E.workspace.onDidChangeTextDocument(i=>this.onEditorChange(i)));let t=E.workspace.createFileSystemWatcher("**/*");this.disposables.push(t,t.onDidChange(i=>this.onDiskChange(i)),t.onDidCreate(i=>this.onDiskChange(i)))}entries=[];lastSaved=new Map;disposables=[];writeTimer;markSaved(e){this.lastSaved.set(e.fsPath,Date.now())}onEditorChange(e){e.document.uri.scheme!=="file"||e.contentChanges.length===0||!e.document.isDirty&&e.reason===void 0||this.record(e.document.uri.fsPath,!1)}onDiskChange(e){if(e.scheme!=="file"||de.test(e.fsPath))return;let t=this.lastSaved.get(e.fsPath);if(!(t!==void 0&&Date.now()-t<ae)){try{if(!y.statSync(e.fsPath).isFile())return}catch{return}this.record(e.fsPath,!0)}}record(e,t){let i=new Date,o=this.entries[this.entries.length-1];!t&&o&&!o.outsideEditor&&o.file===e&&i.getTime()-Date.parse(o.lastTimestamp)<re?(o.lastTimestamp=i.toISOString(),o.changes+=1):this.entries.push({file:e,outsideEditor:t,timestamp:i.toISOString(),lastTimestamp:i.toISOString(),changes:1}),this.scheduleWrite()}scheduleWrite(){this.writeTimer||(this.writeTimer=setTimeout(()=>this.flush(),ce))}flush(){this.writeTimer&&(clearTimeout(this.writeTimer),this.writeTimer=void 0),y.writeFileSync(this.filePath,JSON.stringify(this.entries,null,2))}dispose(){this.flush(),this.disposables.forEach(e=>e.dispose())}};var _=0,l,H,S,I,D,M,Y=r.workspace.getConfiguration("keycrop"),u=[];function z(){I.postMessage({action:"save_plants"})}function le(s){if(_!==0){U(s,"None");return}let e=p.find(i=>i.command===s);if(e&&!e.active){U(s,"None");return}let t=l.growingPlant(s);t?(U(s,t.species),I.postMessage({action:"grow",key:t.key}),z()):(U(s,"None"),l.clearKey(s),q(s),u.push(s),Q(s))}function q(s){let e=u.indexOf(s);e!==-1&&u.splice(e,1)}function Q(s){r.window.showInformationMessage("\u{1F331} A new plant has sprouted in your greenhouse!"),I.postMessage({action:"choose_species",key:s,options:me(l.playerMoney),previouslyHarvested:l.hasHarvested(s)})}function pe(){for(;u.length>0;){let s=u[u.length-1];if(!l.growingPlant(s)){Q(s);return}u.pop()}}function me(s){let e=(a,g)=>({species:a,label:W(a),description:h[a]?.description??"",price:h[a]?.price??0,isFree:P(a),locked:g}),t=a=>P(a)||s>=w(a),i=(a,g)=>w(a)-w(g),o=f.filter(t).sort(i),n=f.filter(a=>!t(a)).sort(i);return[...o.map(a=>e(a,!1)),...n.map(a=>e(a,!0))]}function U(s,e){H.record(s,e,r.window.activeTextEditor?.document.fileName??""),D.postMessage({action:"update_counts",counts:{...H.counts}})}function ye(s){let e=s.globalStorageUri.fsPath;J.mkdirSync(e,{recursive:!0}),H=new R(T.join(e,"hotkeys.json")),S=new A(T.join(e,"plugin_data.json")),S.record("vscode","opened"),s.subscriptions.push(new O(T.join(e,"edits.json"))),l=new F(T.join(e,"plants.json")),l.load(),D=new L(s,()=>({...H.counts}),i=>S.record("instructions",i));let t=[D];_===0&&(I=new K(s,l),M=new N(s,l),t.push(I,M)),s.subscriptions.push(r.window.registerWebviewViewProvider(C.viewType,new C(s,t,i=>S.record("keycrop",i)),{webviewOptions:{retainContextWhenHidden:!0}})),r.workspace.onDidChangeConfiguration(()=>{Y=r.workspace.getConfiguration("keycrop")});for(let{command:i,commandId:o}of p)s.subscriptions.push(r.commands.registerCommand(o,()=>le(i)))}function ge(){}var K=class extends v{constructor(t,i){super(t,o=>S.record("greenhouse",o));this.game=i}id="greenhouse";title="Greenhouse";onMessage(t){switch(t.type){case"init":if(_===0){this.game.load(),this.postMessage({action:"background",value:"dirt"});for(let i of this.game.allPlants)this.postMessage({action:"load",key:i.key,species:i.species,size:i.size,harvested:i.harvested,hotkey_uses:i.hotkey_uses})}else this.postMessage({action:"key-tracking-mode"});break;case"save_plants":{this.game.updateGrowth(t.content),this.game.save();break}case"harvested":{let i=this.game.harvest(t.key);i&&(this.game.save(),M.postMessage({action:"load_harvested",species:i.species,count:1}),i.alreadyOwned&&r.window.showInformationMessage(`\u2728 Your ${t.text.replace(/_/g," ")} plant has been harvested! \u2728`),i.completedAllSpecies&&(r.window.showInformationMessage("Achievement unlocked: you've grown one of every plant!"),M.postMessage({action:"achievement"})));break}case"select_species":{let{key:i,species:o}=t,n=this.game.playerMoney;this.game.plant(i,o),this.game.playerMoney!==n&&M.postMessage({action:"load_money",amount:this.game.playerMoney}),this.postMessage({action:"add",species:o,key:i}),this.game.save(),z(),q(i),pe();break}case"locked_species_click":{let i=t.species,o=h[i];o&&r.window.showInformationMessage(`You need $${o.price} to unlock ${W(i)}.`);break}}}getHtmlContent(t){let i=t.asWebviewUri(r.Uri.joinPath(this.context.extensionUri,"dist/media","style.css")),o=t.asWebviewUri(r.Uri.joinPath(this.context.extensionUri,"dist/media","webview.js"));return`
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <link href="${i}" rel="stylesheet">
          <title>KeyCrop</title>
        </head>
        <body>
          <div id="keycrop" background="${_===0?Y.get("background"):"blackout"}">
          </div>
          ${_===0?'<div id="fence-strip"></div><div id="decoration-strip"></div>':""}
          <script src="${o}"></script>
        </body>
        </html>
      `}},N=class extends v{constructor(t,i){super(t,o=>S.record("inventory",o));this.game=i}id="inventory";title="Inventory";onMessage(t){switch(t.type){case"init":_===0?(this.postMessage({action:"background",value:"inventory"}),this.game.harvested.forEach((i,o)=>{this.postMessage({action:"load_harvested",species:o,count:i})}),this.game.cooked.forEach((i,o)=>{this.postMessage({action:"load_cooked",recipeKey:o,count:i})}),this.postMessage({action:"load_collection",recipeKeys:[...this.game.discovered]}),this.postMessage({action:"load_money",amount:this.game.playerMoney})):this.postMessage({action:"key-tracking-mode"});break;case"sell":{this.game.sell(t.amount??0,t.species,t.recipeKey),this.game.save();break}case"cooked":{this.game.cook(t.recipeKey,t.species)&&this.postMessage({action:"load_collection",recipeKeys:[t.recipeKey]}),this.game.save();break}}}getHtmlContent(t){let i=t.asWebviewUri(r.Uri.joinPath(this.context.extensionUri,"dist/media","style.css")),o=t.asWebviewUri(r.Uri.joinPath(this.context.extensionUri,"dist/media","webview.js")),n=t.asWebviewUri(r.Uri.joinPath(this.context.extensionUri,"dist/media/pot","closed.png")),a=t.asWebviewUri(r.Uri.joinPath(this.context.extensionUri,"dist/media/pot","open.png")),g=t.asWebviewUri(r.Uri.joinPath(this.context.extensionUri,"dist/media/recipes/food"));return`
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <link href="${i}" rel="stylesheet">
          <title>KeyCrop Inventory</title>
        </head>
        <body>
          <div id="empty-inventory-message" class="instructions">You currently don't have anything in your inventory.</div>
          <div id="keycrop">
            <!-- Shelves hidden for now; uncomment to bring them back (renderShelfRow skips when this is missing) -->
            <!-- <div id="shelf-strip"></div> -->
          </div>
          <div id="collection-grid"></div>
          <div id="inventory-bottom-left">
            <div id="money-display">$0</div>
            <button id="collection-btn">Collection</button>
          </div>
          <div id="food-row" hidden></div>
          <div id="inventory-bottom-right" data-food-base="${g}">
            <div id="inventory-pot-wrapper" class="inventory-pot-wrapper">
              <img src="${n}" data-open-src="${n}" data-closed-src="${a}" class="inventory-pot" />
              <span class="inventory-pot-overlay" hidden></span>
            </div>
            <button id="cook-btn" hidden>Cook</button>
            <div id="cook-progress-wrapper" hidden>
              <div id="cook-progress-bar"></div>
            </div>
          </div>
          <script src="${o}"></script>
        </body>
        </html>
      `}};0&&(module.exports={GreenhouseSection,InventorySection,activate,deactivate});
