"use strict";var q=Object.create;var L=Object.defineProperty;var Q=Object.getOwnPropertyDescriptor;var X=Object.getOwnPropertyNames;var Z=Object.getPrototypeOf,ee=Object.prototype.hasOwnProperty;var te=(s,e)=>{for(var t in e)L(s,t,{get:e[t],enumerable:!0})},V=(s,e,t,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of X(e))!ee.call(s,i)&&i!==t&&L(s,i,{get:()=>e[i],enumerable:!(o=Q(e,i))||o.enumerable});return s};var d=(s,e,t)=>(t=s!=null?q(Z(s)):{},V(e||!s||!s.__esModule?L(t,"default",{value:s,enumerable:!0}):t,s)),oe=s=>V(L({},"__esModule",{value:!0}),s);var me={};te(me,{GreenhouseWebViewProvider:()=>x,InventoryWebViewProvider:()=>P,activate:()=>le,deactivate:()=>pe});module.exports=oe(me);var n=d(require("vscode")),$=d(require("fs")),T=d(require("path"));var K=d(require("vscode"));var p=[{key:"ctrl+shift+p",category:"Using VSCode",capital_key:"CTRL+SHIFT+P",command:"command_palette",commandId:"keycrop.growCommandPalette",description:"Show command palette",active:!0},{key:"ctrl+shift+k",category:"Editing",capital_key:"CTRL+SHIFT+K",command:"delete_current_line",commandId:"keycrop.growDeleteCurrentLine",description:"Delete current line",active:!1},{key:"ctrl+shift+\\",category:"Navigating Code",capital_key:"CTRL+SHIFT+\\",command:"jump_to_bracket",commandId:"keycrop.growJumpToBracket",description:"Jump to bracket",active:!1},{key:"ctrl+t",category:"Navigating Code",capital_key:"CTRL+T",command:"show_all_symbols",commandId:"keycrop.growShowAllSymbols",description:"Show all symbols",active:!1},{key:"ctrl+shift+o",category:"Navigating Code",capital_key:"CTRL+SHIFT+O",command:"go_to_symbol",commandId:"keycrop.growGoToSymbol",description:"Go to symbol",active:!1},{key:"ctrl+shift+m",category:"Debugging",capital_key:"CTRL+SHIFT+M",command:"view_problems",commandId:"keycrop.growViewProblems",description:"View problems",active:!1},{key:"ctrl+shift+l",category:"Multicursor",capital_key:"CTRL+SHIFT+L",command:"cursor_at_all_occurrences",commandId:"keycrop.growCursorAtAllOccurrences",description:"Add a cursor at all occurrences",active:!1},{key:"ctrl+shift+space",category:"IntelliSense",capital_key:"CTRL+SHIFT+SPACE",command:"trigger_parameter_hints",commandId:"keycrop.growTriggerParameterHints",description:"Trigger parameter hints",active:!0},{key:"ctrl+\\",category:"Using VSCode",capital_key:"CTRL+\\",command:"split_editor",commandId:"keycrop.growSplitEditor",description:"Split editor",active:!0},{key:"ctrl+shift+tab",category:"Using VSCode",capital_key:"CTRL+SHIFT+TAB",command:"open_last_used_editor_in_group",commandId:"keycrop.growOpenLastUsedEditorInGroup",description:"Open last used editor in group",active:!1},{key:"ctrl+`",category:"Terminal",capital_key:"CTRL+`",command:"toggle_terminal",commandId:"keycrop.growToggleTerminal",description:"Toggle terminal",active:!0},{key:"ctrl+shift+`",category:"Terminal",capital_key:"CTRL+SHIFT+`",command:"create_new_terminal",commandId:"keycrop.growCreateNewTerminal",description:"Create new terminal",active:!0},{key:"ctrl+g",category:"Navigating Code",capital_key:"CTRL+G",command:"go_to_line",commandId:"keycrop.growGoToLine",description:"Go to line",active:!0},{key:"ctrl+.",category:"Navigating Code",capital_key:"CTRL+.",command:"quick_fix",commandId:"keycrop.growQuickFix",description:"Quick Fix",active:!1},{key:"ctrl+shift+s",category:"Using VSCode",capital_key:"CTRL+SHIFT+S",command:"save_file_as",commandId:"keycrop.growSaveFileAs",description:"Save File As",active:!1},{key:"alt+up",category:"Editing",capital_key:"ALT+UP",command:"move_line_up",commandId:"keycrop.growMoveLineUp",description:"Move line up",active:!1},{key:"alt+down",category:"Editing",capital_key:"ALT+DOWN",command:"move_line_down",commandId:"keycrop.growMoveLineDown",description:"Move line down",active:!1},{key:"ctrl+l",category:"Editing",capital_key:"CTRL+L",command:"select_line",commandId:"keycrop.growSelectLine",description:"Select line",active:!1},{key:"shift+alt+i",category:"Multicursor",capital_key:"SHIFT+ALT+I",command:"insert_cursor_at_end_of_each_line_selected",commandId:"keycrop.growInsertCursorAtEndOfEachLineSelected",description:"Insert cursor at end of each line selected",active:!1},{key:"ctrl+shift+up",category:"Multicursor",capital_key:"CTRL+SHIFT+UP",command:"add_cursor_above",commandId:"keycrop.growInsertCursorAbove",description:"Add cursor above",active:!1},{key:"ctrl+shift+down",category:"Multicursor",capital_key:"CTRL+SHIFT+DOWN",command:"add_cursor_below",commandId:"keycrop.growInsertCursorBelow",description:"Add cursor below",active:!1},{key:"ctrl+space",category:"IntelliSense",capital_key:"CTRL+SPACE",command:"trigger_suggest",commandId:"keycrop.growTriggerSuggestions",description:"Trigger suggestions",active:!1},{key:"ctrl+k ctrl+i",category:"IntelliSense",capital_key:"CTRL+K CTRL+I",command:"show_hover",commandId:"keycrop.growShowHover",description:"Show hover with function details",active:!1},{key:"ctrl+k v",category:"Markdown",capital_key:"CTRL+K V",command:"open_markdown_side",commandId:"keycrop.growOpenMarkdownSide",description:"Open markdown to the side",active:!0},{key:"ctrl+shift+v",category:"Markdown",capital_key:"CTRL+SHIFT+V",command:"open_markdown_preview",commandId:"keycrop.growOpenMarkdownPreview",description:"Open markdown preview",active:!0},{key:"ctrl+h",category:"Search",capital_key:"CTRL+H",command:"replace",commandId:"keycrop.growReplace",description:"Replace",active:!0},{key:"shift+alt+down",category:"Editing",capital_key:"SHIFT+ALT+DOWN",command:"copy_line_below",commandId:"keycrop.growCopyLineBelow",description:"Copy line below",active:!1},{key:"shift+alt+up",category:"Editing",capital_key:"SHIFT+ALT+UP",command:"copy_line_above",commandId:"keycrop.growCopyLineAbove",description:"Copy line above",active:!1},{key:"ctrl+f",category:"Search",capital_key:"CTRL+F",command:"find",commandId:"keycrop.growFind",description:"Find",active:!0},{key:"shift+alt+right",category:"Editing",capital_key:"SHIFT+ALT+RIGHT",command:"expand_selection",commandId:"keycrop.growExpandSelection",description:"Expand selection",active:!1},{key:"shift+alt+left",category:"Editing",capital_key:"SHIFT+ALT+LEFT",command:"reduce_selection",commandId:"keycrop.growReduceSelection",description:"Reduce selection",active:!1},{key:"ctrl+shift+a",category:"Editing",capital_key:"CTRL+SHIFT+A",command:"toggle_block_comment",commandId:"keycrop.growToggleBlockComment",description:"Toggle block comment",active:!1},{key:"ctrl+c",category:"Editing",capital_key:"CTRL+C",command:"copy",commandId:"keycrop.growCopy",description:"Copy",active:!1},{key:"ctrl+v",category:"Editing",capital_key:"CTRL+V",command:"paste",commandId:"keycrop.growPaste",description:"Paste",active:!1},{key:"ctrl+]",category:"Editing",capital_key:"CTRL+]",command:"indent_line",commandId:"keycrop.growIndentLine",description:"Indent selection",active:!0},{key:"ctrl+[",category:"Editing",capital_key:"CTRL+[",command:"outdent_line",commandId:"keycrop.growOutdentLine",description:"Outdent selection",active:!0}],j=[{name:"Novice",minUses:1,className:"level-novice"},{name:"Apprentice",minUses:15,className:"level-apprentice"},{name:"Journeyman",minUses:30,className:"level-journeyman"},{name:"Expert",minUses:60,className:"level-expert"},{name:"Grandmaster",minUses:120,className:"level-grandmaster"}];var y=class{constructor(e,t){this.context=e;this.onViewEvent=t}view;postMessage(e){this.view?.webview.postMessage(e)}resolveWebviewView(e,t,o){this.view=e,this.onViewEvent?.("opened"),e.onDidChangeVisibility(()=>this.onViewEvent?.(e.visible?"opened":"closed")),e.onDidDispose(()=>this.onViewEvent?.("closed"));let i=e.webview;i.options={enableScripts:!0},i.html=this.getHtmlContent(i),i.onDidReceiveMessage(a=>this.onMessage(a))}};var S=class extends y{constructor(t,o,i){super(t,i);this.getHotkeyCounts=o}static viewType="instructions";onMessage(t){t.type==="init"&&this.postMessage({action:"update_counts",counts:this.getHotkeyCounts()})}getHtmlContent(t){let o=t.asWebviewUri(K.Uri.joinPath(this.context.extensionUri,"dist/media","style.css")),i=p.filter(c=>c.active),r=[...new Set(i.map(c=>c.category))].map(c=>`<button class="category-btn" data-category="${c}">${c}</button>`).join(`
        `),v=i.map(c=>`<tr data-category="${c.category}" data-command="${c.command}"><td>${c.capital_key}</td><td>${c.description}</td><td class="use-count">0</td><td class="level-cell"></td></tr>`).join(`
                `);return`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link href="${o}" rel="stylesheet">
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
                ${v}
              </tbody>
            </table>
          </div>
          <div class="category-btn-row">
            ${r}
          </div>
        </div>
        <script>
          const vscode = acquireVsCodeApi();
          const LEVELS = ${JSON.stringify(j)};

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
    `}};var h={bean:{price:2,category:"vegetable",description:"A humble unassuming legume."},tomato:{price:2,category:"vegetable",description:"This crop has a wide variety of culinary uses."},broccoli:{price:2,category:"vegetable",description:"Nutritious"},chili:{price:2,category:"vegetable",description:"Spicy and flavorful."},lettuce:{price:2,category:"vegetable",description:"Great in salads"},rhubarb:{price:2,category:"vegetable",description:"The stalks are edible."},ivy:{price:25,category:"decorative",description:"A decorative ground cover."},jacaranda_tree:{price:25,category:"decorative",description:"A tree with purple leaves."},raspberry:{price:4,category:"fruit",description:"A sweet and tart fruit."},strawberry:{price:4,category:"fruit",description:"A sweet and juicy fruit."},watermelon:{price:4,category:"fruit",description:"Great with hotkeys in the summer."},glowberry:{price:50,category:"exotic",description:"Glowberries emit a soft bioluminescent hue."},bulbino:{price:50,category:"exotic",description:"A mysterious plant."},poison_cabbage:{price:50,category:"exotic",description:"Closely related to regular cabbage."},neon_mould:{price:50,category:"exotic",description:"Radioactive mould."}},f=Object.keys(h);function D(s){return s.replace(/_/g," ").replace(/\b\w/g,e=>e.toUpperCase())}function R(s){let e=h[s];return!e||e.category==="vegetable"}function w(s){return R(s)?0:h[s].price}var m=d(require("fs")),G=d(require("path"));var F=class s{constructor(e){this.filePath=e}plants=[];harvestedCounts=new Map;cookedFoodCounts=new Map;discoveredRecipes=new Set;harvestsByKey=new Map;money=0;get playerMoney(){return this.money}get allPlants(){return this.plants}get harvested(){return this.harvestedCounts}get cooked(){return this.cookedFoodCounts}get discovered(){return this.discoveredRecipes}get keyHarvests(){return this.harvestsByKey}hasHarvested(e){return this.harvestsByKey.has(e)}load(){if(this.plants=[],!!m.existsSync(this.filePath))try{let e=JSON.parse(m.readFileSync(this.filePath,"utf8")),t=e.plants??e;this.harvestedCounts=new Map(Object.entries(e.harvestedCounts??{})),this.cookedFoodCounts=new Map(Object.entries(e.cookedFoodCounts??{})),this.money=e.playerMoney??0,this.harvestsByKey=new Map(Object.entries(e.harvestsByKey??{})),this.discoveredRecipes=new Set([...e.discoveredRecipes??[],...this.cookedFoodCounts.keys()]);let o=new Map;for(let i of t){let a=o.get(i.key);(!a||!i.harvested&&a.harvested)&&o.set(i.key,{key:i.key,species:i.species,size:i.size,harvested:i.harvested,hotkey_uses:i.hotkey_uses})}this.plants=Array.from(o.values());for(let i of this.plants)i.harvested&&!this.harvestsByKey.has(i.key)&&this.harvestsByKey.set(i.key,1)}catch(e){console.error("Saved plants could not be loaded"),console.error(e),this.plants=[]}}save(){m.mkdirSync(G.dirname(this.filePath),{recursive:!0}),m.writeFileSync(this.filePath,JSON.stringify({plants:this.plants,harvestedCounts:Object.fromEntries(this.harvestedCounts),cookedFoodCounts:Object.fromEntries(this.cookedFoodCounts),discoveredRecipes:[...this.discoveredRecipes],harvestsByKey:Object.fromEntries(this.harvestsByKey),playerMoney:this.money}))}growingPlant(e){return this.plants.find(t=>t.key===e&&!t.harvested)}clearKey(e){this.plants=this.plants.filter(t=>t.key!==e)}plant(e,t){this.money-=w(t);let o={key:e,species:t,size:"start",harvested:!1,hotkey_uses:1};return this.plants.push(o),o}updateGrowth(e){for(let t of e){let o=this.plants.find(i=>i.key===t.key);o&&(o.size=t.size,o.hotkey_uses=t.hotkey_uses)}}harvest(e){let t=this.growingPlant(e);if(!t)return;let o=this.harvestedCounts.has(t.species),i=this.harvestedCounts.size;t.harvested=!0,this.harvestsByKey.set(e,(this.harvestsByKey.get(e)??0)+1),this.harvestedCounts.set(t.species,(this.harvestedCounts.get(t.species)??0)+1);let a=i<f.length&&this.harvestedCounts.size===f.length;return{species:t.species,alreadyOwned:o,completedAllSpecies:a}}sell(e,t,o){this.money+=e,t?s.decrement(this.harvestedCounts,t):o&&s.decrement(this.cookedFoodCounts,o)}cook(e,t){this.cookedFoodCounts.set(e,(this.cookedFoodCounts.get(e)??0)+1);for(let i of t)s.decrement(this.harvestedCounts,i);let o=!this.discoveredRecipes.has(e);return this.discoveredRecipes.add(e),o}static decrement(e,t){let o=e.get(t)??0;o<=1?e.delete(t):e.set(t,o-1)}};var k=d(require("fs"));var A=class s{constructor(e){this.filePath=e;if(k.existsSync(e))try{this.log=JSON.parse(k.readFileSync(e,"utf8"))}catch{this.log=[]}this.useCounts=s.countUses(this.log)}log=[];useCounts={};get counts(){return this.useCounts}record(e,t,o){let i=p.find(a=>a.command===e);this.log.push({hotkey:i?.capital_key??e,species:t,timestamp:new Date().toISOString(),file:o}),k.writeFileSync(this.filePath,JSON.stringify(this.log,null,2)),this.useCounts[e]=(this.useCounts[e]??0)+1}static countUses(e){let t=new Map(p.map(i=>[i.capital_key,i.command])),o={};for(let i of e){let a=t.get(i.hotkey)??i.hotkey;o[a]=(o[a]??0)+1}return o}};var b=d(require("fs")),O=class{constructor(e){this.filePath=e;if(b.existsSync(e))try{this.entries=JSON.parse(b.readFileSync(e,"utf8"))}catch{this.entries=[]}}entries=[];record(e,t){this.entries.push({view:e,event:t,timestamp:new Date().toISOString()}),b.writeFileSync(this.filePath,JSON.stringify(this.entries,null,2))}};var g=d(require("fs")),C=d(require("vscode")),ie=6e4,se=2e3,ne=2e3,re=/[\\/](\.git|__pycache__|node_modules|\.venv|venv)([\\/]|$)/,U=class{constructor(e){this.filePath=e;if(g.existsSync(e))try{this.entries=JSON.parse(g.readFileSync(e,"utf8"))}catch{this.entries=[]}this.disposables.push(C.workspace.onWillSaveTextDocument(o=>this.markSaved(o.document.uri)),C.workspace.onDidSaveTextDocument(o=>this.markSaved(o.uri)),C.workspace.onDidChangeTextDocument(o=>this.onEditorChange(o)));let t=C.workspace.createFileSystemWatcher("**/*");this.disposables.push(t,t.onDidChange(o=>this.onDiskChange(o)),t.onDidCreate(o=>this.onDiskChange(o)))}entries=[];lastSaved=new Map;disposables=[];writeTimer;markSaved(e){this.lastSaved.set(e.fsPath,Date.now())}onEditorChange(e){e.document.uri.scheme!=="file"||e.contentChanges.length===0||!e.document.isDirty&&e.reason===void 0||this.record(e.document.uri.fsPath,!1)}onDiskChange(e){if(e.scheme!=="file"||re.test(e.fsPath))return;let t=this.lastSaved.get(e.fsPath);if(!(t!==void 0&&Date.now()-t<se)){try{if(!g.statSync(e.fsPath).isFile())return}catch{return}this.record(e.fsPath,!0)}}record(e,t){let o=new Date,i=this.entries[this.entries.length-1];!t&&i&&!i.outsideEditor&&i.file===e&&o.getTime()-Date.parse(i.lastTimestamp)<ie?(i.lastTimestamp=o.toISOString(),i.changes+=1):this.entries.push({file:e,outsideEditor:t,timestamp:o.toISOString(),lastTimestamp:o.toISOString(),changes:1}),this.scheduleWrite()}scheduleWrite(){this.writeTimer||(this.writeTimer=setTimeout(()=>this.flush(),ne))}flush(){this.writeTimer&&(clearTimeout(this.writeTimer),this.writeTimer=void 0),g.writeFileSync(this.filePath,JSON.stringify(this.entries,null,2))}dispose(){this.flush(),this.disposables.forEach(e=>e.dispose())}};var _=0,l,W,E,I,N,M,B=n.workspace.getConfiguration("keycrop"),u=[];function J(){I.postMessage({action:"save_plants"})}function ae(s){if(_!==0){H(s,"None");return}let e=p.find(o=>o.command===s);if(e&&!e.active){H(s,"None");return}let t=l.growingPlant(s);t?(H(s,t.species),I.postMessage({action:"grow",key:t.key}),J()):(H(s,"None"),l.clearKey(s),Y(s),u.push(s),z(s))}function Y(s){let e=u.indexOf(s);e!==-1&&u.splice(e,1)}function z(s){n.window.showInformationMessage("\u{1F331} A new plant has sprouted in your greenhouse!"),I.postMessage({action:"choose_species",key:s,options:de(l.playerMoney),previouslyHarvested:l.hasHarvested(s)})}function ce(){for(;u.length>0;){let s=u[u.length-1];if(!l.growingPlant(s)){z(s);return}u.pop()}}function de(s){let e=(r,v)=>({species:r,label:D(r),description:h[r]?.description??"",price:h[r]?.price??0,isFree:R(r),locked:v}),t=r=>R(r)||s>=w(r),o=(r,v)=>w(r)-w(v),i=f.filter(t).sort(o),a=f.filter(r=>!t(r)).sort(o);return[...i.map(r=>e(r,!1)),...a.map(r=>e(r,!0))]}function H(s,e){W.record(s,e,n.window.activeTextEditor?.document.fileName??""),N.postMessage({action:"update_counts",counts:{...W.counts}})}function le(s){let e=s.globalStorageUri.fsPath;$.mkdirSync(e,{recursive:!0}),W=new A(T.join(e,"hotkeys.json")),E=new O(T.join(e,"plugin_data.json")),E.record("vscode","opened"),s.subscriptions.push(new U(T.join(e,"edits.json"))),l=new F(T.join(e,"plants.json")),l.load(),N=new S(s,()=>({...W.counts}),t=>E.record("instructions",t)),s.subscriptions.push(n.window.registerWebviewViewProvider(S.viewType,N)),_===0&&(I=new x(s,l),s.subscriptions.push(n.window.registerWebviewViewProvider(x.viewType,I,{webviewOptions:{retainContextWhenHidden:!0}})),M=new P(s,l),s.subscriptions.push(n.window.registerWebviewViewProvider(P.viewType,M,{webviewOptions:{retainContextWhenHidden:!0}}))),n.workspace.onDidChangeConfiguration(()=>{B=n.workspace.getConfiguration("keycrop")});for(let{command:t,commandId:o}of p)s.subscriptions.push(n.commands.registerCommand(o,()=>ae(t)))}function pe(){}var x=class extends y{constructor(t,o){super(t,i=>E.record("greenhouse",i));this.game=o}static viewType="greenhouse";onMessage(t){switch(t.type){case"init":if(_===0){this.game.load(),this.postMessage({action:"background",value:"dirt"});for(let o of this.game.allPlants)this.postMessage({action:"load",key:o.key,species:o.species,size:o.size,harvested:o.harvested,hotkey_uses:o.hotkey_uses})}else this.postMessage({action:"key-tracking-mode"});break;case"save_plants":{this.game.updateGrowth(t.content),this.game.save();break}case"harvested":{let o=this.game.harvest(t.key);o&&(this.game.save(),M.postMessage({action:"load_harvested",species:o.species,count:1}),o.alreadyOwned&&n.window.showInformationMessage(`\u2728 Your ${t.text.replace(/_/g," ")} plant has been harvested! \u2728`),o.completedAllSpecies&&(n.window.showInformationMessage("Achievement unlocked: you've grown one of every plant!"),M.postMessage({action:"achievement"})));break}case"select_species":{let{key:o,species:i}=t,a=this.game.playerMoney;this.game.plant(o,i),this.game.playerMoney!==a&&M.postMessage({action:"load_money",amount:this.game.playerMoney}),this.postMessage({action:"add",species:i,key:o}),this.game.save(),J(),Y(o),ce();break}case"locked_species_click":{let o=t.species,i=h[o];i&&n.window.showInformationMessage(`You need $${i.price} to unlock ${D(o)}.`);break}}}getHtmlContent(t){let o=t.asWebviewUri(n.Uri.joinPath(this.context.extensionUri,"dist/media","style.css")),i=t.asWebviewUri(n.Uri.joinPath(this.context.extensionUri,"dist/media","webview.js"));return`
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <link href="${o}" rel="stylesheet">
          <title>KeyCrop</title>
        </head>
        <body>
          <div id="keycrop" background="${_===0?B.get("background"):"blackout"}">
          </div>
          ${_===0?'<div id="fence-strip"></div><div id="decoration-strip"></div>':""}
          <script src="${i}"></script>
        </body>
        </html>
      `}},P=class extends y{constructor(t,o){super(t,i=>E.record("inventory",i));this.game=o}static viewType="inventory";onMessage(t){switch(t.type){case"init":_===0?(this.postMessage({action:"background",value:"inventory"}),this.game.harvested.forEach((o,i)=>{this.postMessage({action:"load_harvested",species:i,count:o})}),this.game.cooked.forEach((o,i)=>{this.postMessage({action:"load_cooked",recipeKey:i,count:o})}),this.postMessage({action:"load_collection",recipeKeys:[...this.game.discovered]}),this.postMessage({action:"load_money",amount:this.game.playerMoney})):this.postMessage({action:"key-tracking-mode"});break;case"sell":{this.game.sell(t.amount??0,t.species,t.recipeKey),this.game.save();break}case"cooked":{this.game.cook(t.recipeKey,t.species)&&this.postMessage({action:"load_collection",recipeKeys:[t.recipeKey]}),this.game.save();break}}}getHtmlContent(t){let o=t.asWebviewUri(n.Uri.joinPath(this.context.extensionUri,"dist/media","style.css")),i=t.asWebviewUri(n.Uri.joinPath(this.context.extensionUri,"dist/media","webview.js")),a=t.asWebviewUri(n.Uri.joinPath(this.context.extensionUri,"dist/media/pot","closed.png")),r=t.asWebviewUri(n.Uri.joinPath(this.context.extensionUri,"dist/media/pot","open.png")),v=t.asWebviewUri(n.Uri.joinPath(this.context.extensionUri,"dist/media/recipes/food"));return`
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <link href="${o}" rel="stylesheet">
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
          <div id="inventory-bottom-right" data-food-base="${v}">
            <div id="inventory-pot-wrapper" class="inventory-pot-wrapper">
              <img src="${a}" data-open-src="${a}" data-closed-src="${r}" class="inventory-pot" />
              <span class="inventory-pot-overlay" hidden></span>
            </div>
            <button id="cook-btn" hidden>Cook</button>
            <div id="cook-progress-wrapper" hidden>
              <div id="cook-progress-bar"></div>
            </div>
          </div>
          <script src="${i}"></script>
        </body>
        </html>
      `}};0&&(module.exports={GreenhouseWebViewProvider,InventoryWebViewProvider,activate,deactivate});
