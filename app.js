const QUESTIONS=[
['ديني','ما اسم الشهر الذي يأتي بعد شهر رمضان؟','شوال',['شوال','شعبان','ذو القعدة','محرم'],'سهل'],['جغرافيا','ما عاصمة المملكة العربية السعودية؟','الرياض',['الرياض','جدة','الدمام','مكة المكرمة'],'سهل'],['علوم','ما الكوكب المعروف بالكوكب الأحمر؟','المريخ',['المريخ','الزهرة','زحل','عطارد'],'سهل'],['ثقافة','كم عدد أيام الأسبوع؟','سبعة أيام',['سبعة أيام','خمسة أيام','ستة أيام','ثمانية أيام'],'سهل'],['حياة','ما العضو الذي يضخ الدم في جسم الإنسان؟','القلب',['القلب','الرئة','الكبد','المعدة'],'سهل'],['جغرافيا','ما أكبر محيطات العالم؟','المحيط الهادئ',['المحيط الهادئ','المحيط الأطلسي','المحيط الهندي','المحيط المتجمد الشمالي'],'متوسط'],['علوم','ما الغاز الذي تمتصه النباتات من الهواء؟','ثاني أكسيد الكربون',['الأكسجين','النيتروجين','ثاني أكسيد الكربون','الهيدروجين'],'متوسط'],['ديني','كم عدد أركان الإسلام؟','خمسة',['خمسة','أربعة','ستة','سبعة'],'سهل'],['ثقافة','ما اللغة الرسمية في البرازيل؟','البرتغالية',['الإسبانية','البرتغالية','الفرنسية','الإنجليزية'],'متوسط'],['جغرافيا','في أي قارة تقع دولة كينيا؟','أفريقيا',['آسيا','أفريقيا','أوروبا','أمريكا الجنوبية'],'سهل'],['علوم','ما وحدة قياس شدة التيار الكهربائي؟','الأمبير',['الفولت','الأمبير','الواط','الأوم'],'متوسط'],['حياة','ما اسم العملية التي يصنع بها النبات غذاءه مستفيداً من ضوء الشمس؟','البناء الضوئي',['التنفس','البناء الضوئي','التبخر','التلقيح'],'متوسط'],['ديني','ما اسم الغار الذي نزل فيه الوحي على النبي محمد ﷺ؟','غار حراء',['غار ثور','غار حراء','غار أحد','غار النور'],'سهل'],['جغرافيا','ما النهر الذي يمر بمدينة القاهرة؟','نهر النيل',['نهر النيل','نهر دجلة','نهر الفرات','نهر الأردن'],'سهل'],['علوم','ما العنصر الكيميائي الذي رمزه O؟','الأكسجين',['الذهب','الأكسجين','الحديد','الهيدروجين'],'متوسط'],['ثقافة','كم ضلعاً للمثلث؟','ثلاثة',['ثلاثة','أربعة','خمسة','ستة'],'سهل'],['جغرافيا','ما أعلى قمة جبلية في العالم؟','جبل إيفرست',['جبل كليمنجارو','جبل إيفرست','جبل فوجي','جبل مون بلان'],'متوسط'],['ديني','ما السورة التي تُسمى قلب القرآن؟','سورة يس',['سورة الرحمن','سورة يس','سورة الملك','سورة الكهف'],'متوسط'],['علوم','ما أسرع الحيوانات البرية؟','الفهد الصياد',['الأسد','الفهد الصياد','الغزال','الحصان'],'متوسط'],['حياة','أي فيتامين ينتجه الجسم عند تعرض الجلد للشمس؟','فيتامين د',['فيتامين أ','فيتامين ب12','فيتامين د','فيتامين ج'],'متوسط'],['جغرافيا','ما عاصمة اليابان؟','طوكيو',['كيوتو','طوكيو','أوساكا','هيروشيما'],'سهل'],['ثقافة','ما اسم أكبر قارة في العالم من حيث المساحة؟','آسيا',['أفريقيا','أوروبا','آسيا','أمريكا الشمالية'],'متوسط'],['علوم','كم عدد حجرات قلب الإنسان؟','أربع حجرات',['حجرتان','ثلاث حجرات','أربع حجرات','خمس حجرات'],'متوسط'],['ديني','ما اسم أم النبي عيسى عليه السلام؟','مريم عليها السلام',['آسيا','مريم عليها السلام','هاجر','خديجة'],'سهل'],['جغرافيا','أي دولة تُعرف بأرض الشمس المشرقة؟','اليابان',['الصين','اليابان','كوريا الجنوبية','تايلاند'],'متوسط'],['ثقافة','من مؤلف رواية «البؤساء»؟','فيكتور هوغو',['تشارلز ديكنز','فيكتور هوغو','ليو تولستوي','نجيب محفوظ'],'صعب'],['علوم','ما أصغر عظمة في جسم الإنسان؟','عظمة الركاب في الأذن',['عظمة الأنف','عظمة الركاب في الأذن','عظمة الإصبع','عظمة الترقوة'],'صعب'],['جغرافيا','ما الدولة التي تضم مدينتي سيدني وملبورن؟','أستراليا',['نيوزيلندا','أستراليا','كندا','جنوب أفريقيا'],'سهل'],['ديني','في أي مدينة يقع المسجد النبوي؟','المدينة المنورة',['مكة المكرمة','المدينة المنورة','القدس','الطائف'],'سهل'],['حياة','ما الأداة المستخدمة لقياس درجة الحرارة؟','مقياس الحرارة',['البارومتر','مقياس الحرارة','الميزان','مقياس السرعة'],'سهل'],['علوم','ما اسم تحول المادة من الحالة الصلبة إلى الغازية مباشرة؟','التسامي',['التكاثف','التسامي','التجمد','الانصهار'],'صعب'],['جغرافيا','ما المضيق الذي يفصل بين المغرب وإسبانيا؟','مضيق جبل طارق',['مضيق هرمز','مضيق جبل طارق','باب المندب','قناة السويس'],'متوسط'],['ثقافة','ما العملة الرسمية في المملكة المتحدة؟','الجنيه الإسترليني',['اليورو','الجنيه الإسترليني','الدولار','الفرنك'],'متوسط'],['علوم','كم عدد الكروموسومات في الخلية البشرية الطبيعية؟','46',['23','44','46','48'],'صعب'],['حياة','ما أكبر عضو في جسم الإنسان؟','الجلد',['الكبد','الرئة','الجلد','الأمعاء'],'متوسط'],['جغرافيا','ما عاصمة كندا؟','أوتاوا',['تورونتو','فانكوفر','أوتاوا','مونتريال'],'متوسط'],['ديني','ما اسم أول مسجد بُني في الإسلام؟','مسجد قباء',['المسجد الأقصى','مسجد قباء','المسجد النبوي','المسجد الحرام'],'متوسط'],['علوم','ما وحدة قياس القوة؟','النيوتن',['الجول','النيوتن','الباسكال','الكولوم'],'صعب'],['ثقافة','كم عدد ألوان قوس قزح المتعارف عليها؟','سبعة',['خمسة','ستة','سبعة','ثمانية'],'سهل'],['جغرافيا','ما أكبر دولة في العالم من حيث المساحة؟','روسيا',['الصين','كندا','روسيا','الولايات المتحدة'],'متوسط'],['علوم','ما الجزء المسؤول عن التحكم في الخلية؟','النواة',['الغشاء','النواة','السيتوبلازم','الجدار الخلوي'],'متوسط'],['حياة','ما اسم الجهاز الذي يقيس الضغط الجوي؟','البارومتر',['الترمومتر','البارومتر','الهيدرومتر','الأنيمومتر'],'صعب'],['جغرافيا','أي بحر يفصل بين قارتي أفريقيا وأوروبا؟','البحر المتوسط',['البحر الأحمر','بحر العرب','البحر المتوسط','بحر قزوين'],'متوسط'],['ديني','كم عدد الصلوات المفروضة في اليوم والليلة؟','خمس صلوات',['ثلاث صلوات','خمس صلوات','ست صلوات','سبع صلوات'],'سهل'],['علوم','أي معدن يكون سائلاً في درجة حرارة الغرفة؟','الزئبق',['الحديد','النحاس','الزئبق','الألومنيوم'],'صعب'],['ثقافة','ما اسم الفن الياباني لطي الورق؟','الأوريغامي',['الخط العربي','الأوريغامي','الكاليغرافي','الفسيفساء'],'متوسط'],['جغرافيا','ما عاصمة المغرب؟','الرباط',['الدار البيضاء','مراكش','الرباط','فاس'],'سهل'],['علوم','ما اسم المجرة التي تقع فيها مجموعتنا الشمسية؟','درب التبانة',['مجرة المرأة المسلسلة','درب التبانة','مجرة سومبريرو','مجرة المثلث'],'صعب'],['حياة','ما الفصيلة التي تُعرف بالمانح العام لخلايا الدم الحمراء؟','O سالب',['AB موجب','A موجب','O سالب','B سالب'],'صعب'],['ثقافة','ما اسم أقدم جامعة لا تزال تعمل بحسب مصادر تاريخية شائعة؟','جامعة القرويين',['جامعة أكسفورد','جامعة القرويين','جامعة بولونيا','جامعة الأزهر'],'صعب']
].map((x,i)=>({id:i,category:x[0],question:x[1],answer:x[2],options:x[3],difficulty:x[4]}));
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],fa=n=>new Intl.NumberFormat('ar-SA').format(n);
const room=new URLSearchParams(location.search).get('room')||'HILAL-'+Math.random().toString(36).slice(2,7).toUpperCase();
let selected=new Set(),timerId=null,fastTimerId=null,audioCtx=null,toastId=null;
const isStage=new URLSearchParams(location.search).get('view')==='stage';let stageAudioUnlocked=false,lastSoundCueId=null;
const stageSounds={question:new Audio('question-cue.wav'),tick:new Audio('countdown-tick.wav'),tension:new Audio('tension-bed.wav')};stageSounds.tick.loop=true;stageSounds.tension.loop=true;stageSounds.tick.volume=.35;stageSounds.tension.volume=.12;
let state={title:'مسابقة أبو بسام الرمضانية ٢',teamA:'فريق أبو بسام',teamB:'فريق الأبطال',membersA:'المتسابق الأول، المتسابق الثاني',membersB:'المتسابق الأول، المتسابق الثاني',scoreA:0,scoreB:0,cashA:0,cashB:0,round:0,questions:[],prizes:[],usedQuestionIds:[],replacementPrizes:[],answerTime:20,remaining:20,timerRunning:false,questionVisible:false,answerVisible:false,stageIntro:false,result:'',resultType:'',status:'idle',fastIndex:0,fastUsed:false,fastToken:'',fastOpen:false,fastQuestionVisible:false,fastOwner:'',fastRemaining:5,helpsA:2,helpsB:2,fastPenalty:25,fastTime:10,fastOptionsEnabled:false,fastPrizeDiscount:0,fastResume:null};const sbUrl='https://yfobhecumfjorjfwtwjv.supabase.co',sbKey='sb_publishable_rb0vPYg4iisVfML1MFb0Ag_p8iaJ_Os'; let supa=null,channel=null;
function mergeIncoming(incoming){if((state._updatedAt||0)>(incoming._updatedAt||0))return state;const merged={...state,...incoming};if(!Object.prototype.hasOwnProperty.call(incoming,'cashA')||!Object.prototype.hasOwnProperty.call(incoming,'cashB')){merged.cashA=Number(incoming.scoreA)||0;merged.cashB=Number(incoming.scoreB)||0;merged.scoreA=0;merged.scoreB=0}return merged}function syncStatus(message){const panel=$('#connection-state');let stage=$('#stage-sync-status');if(panel)panel.textContent=message;if(!stage){stage=document.createElement('div');stage.id='stage-sync-status';Object.assign(stage.style,{position:'absolute',bottom:'9px',left:'50%',transform:'translateX(-50%)',fontSize:'10px',color:'#9aabc0',textAlign:'center',zIndex:'2'});$('#stage-view')?.append(stage)}stage.textContent=message}
try{const c=JSON.parse(localStorage.getItem('ramadan_state')||'null');if(c){state=mergeIncoming(c);selected=new Set(state.questions.map(q=>q.id))}}catch{}
function persist(){state._updatedAt=Date.now();if(!['playing','finished','fast'].includes(state.status))state.questions=[...selected].map(id=>QUESTIONS.find(q=>q.id===id)).filter(Boolean);try{localStorage.setItem('ramadan_state',JSON.stringify(state))}catch{};bc?.postMessage(state);if(supa)supa.from('ramadan_rooms').upsert({room_id:room,payload:state},{onConflict:'room_id'}).then(({error})=>{if(error)syncStatus('تعذر حفظ الجولة: '+error.message);else syncStatus('المزامنة الحية متصلة · الغرفة '+room)}).catch(error=>syncStatus('تعذر حفظ الجولة: '+error.message));render()}
function renderQuestions(){let search=$('#search-questions').value.trim(),cat=$('#category-filter').value;let rows=QUESTIONS.filter(q=>(cat==='الكل'||q.category===cat)&&q.question.includes(search));$('#question-list').innerHTML=rows.map(q=>`<label class="q-item"><input type="checkbox" data-id="${q.id}" ${selected.has(q.id)?'checked':''}><span><p>${q.question}</p><span class="q-meta"><span>${q.category}</span><span>·</span><span>${q.difficulty}</span></span></span><span class="difficulty ${q.difficulty}">${q.difficulty}</span></label>`).join('')||'<div style="padding:20px;color:#92a1b6;font-size:12px">ما لقينا سؤال بهذا البحث.</div>';$$('#question-list input').forEach(el=>el.onchange=()=>{let id=+el.dataset.id;if(el.checked){if(selected.size>=+$('#question-count').value){el.checked=false;notify('وصلت للعدد المحدد من الأسئلة');return}selected.add(id)}else selected.delete(id);renderQuestions();updateSelection()});$('#selected-count').textContent=fa(selected.size);$('#count-target').textContent=fa(+$('#question-count').value)}
function updateSelection(){$('#selected-count').textContent=fa(selected.size);$('#count-target').textContent=fa(+$('#question-count').value);$('#bank-hint').textContent=`تم اختيار ${fa(selected.size)} من ${fa(+$('#question-count').value)} سؤالاً`}
function payouts(qs){let weights=qs.map(q=>q.difficulty==='سهل'?1:q.difficulty==='متوسط'?2:3),sum=weights.reduce((a,b)=>a+b,0),total=+$('#prize-total').value||0,min=+$('#prize-min').value||0,units=Math.max(0,Math.round(total/5)),minUnits=Math.ceil(min/5),remaining=Math.max(0,units-minUnits*qs.length),extra=weights.map(w=>Math.floor(remaining*w/sum)),left=remaining-extra.reduce((a,b)=>a+b,0);for(let i=0;i<left;i++)extra[i%qs.length]++;return extra.map(n=>(minUnits+n)*5)}
function renderStageResult(){const box=$('#stage-result'),panel=$('.stage-question'),kind=state.resultType;if(!box||!panel)return;panel.classList.toggle('showing-result',!!kind);box.replaceChildren();if(!kind){box.className='stage-result';box.textContent=state.result||'';return}box.className='stage-result result-'+kind;const icon=document.createElement('div');icon.className='result-icon';icon.textContent=kind==='correct'?'✓':'×';const title=document.createElement('strong');title.className='result-title';title.textContent=kind==='correct'?'إجابة صحيحة':'إجابة خاطئة';box.append(icon,title);const reward=document.createElement('div');reward.className='result-reward';reward.textContent=kind==='correct'?'+ '+fa(state.resultPoints||100)+' نقطة · + '+fa(state.resultCash||0)+' ريال':(state.result||'حاولوا في السؤال التالي');box.append(reward)}
function render(){let q=state.questions[state.round]||null;$('#contest-name').value=state.title;$('#team-a').value=state.teamA;$('#team-b').value=state.teamB;$('#members-a').value=state.membersA||'';$('#members-b').value=state.membersB||'';$('#score-a-name').textContent=state.teamA;$('#score-b-name').textContent=state.teamB;$('#score-a').textContent=fa(state.scoreA);$('#score-b').textContent=fa(state.scoreB);$('#round-current').textContent=fa(state.questions.length?state.round+1:0);$('#round-total').textContent=fa(state.questions.length||+$('#question-count').value);$('#timer').textContent=fa(state.remaining);$('#answer-time').value=state.answerTime;$('#game-status').textContent=state.status==='playing'?'المسابقة جارية':state.status==='finished'?'انتهت الجولة':'لم تبدأ الجولة';$('#active-question').textContent=q?(state.questionVisible?q.question:'اضغط «السؤال التالي» لعرض السؤال'):state.status==='finished'?'انتهت المسابقة':'لم يتم اختيار سؤال بعد';$('#active-answer').textContent=state.answerVisible&&q?q.answer:'—';$('#active-difficulty').textContent=q?q.difficulty:'—';$('#active-prize').textContent=q&&state.prizes[state.round]?`${fa(state.prizes[state.round])} ريال`:'—';$('#prize-progress').textContent=q?`من إجمالي ${fa(state.prizes.reduce((a,b)=>a+b,0))} ريال`:'اختر أسئلتك وحدد إجمالي الجوائز';$('#timer-toggle').textContent=timerId?'أوقف المؤقت':'ابدأ المؤقت';$('#stage-title').textContent=state.title;$('#stage-a-name').textContent=state.teamA;$('#stage-b-name').textContent=state.teamB;$('#stage-a-members').textContent=(state.membersA||'').replaceAll('،',' · ');$('#stage-b-members').textContent=(state.membersB||'').replaceAll('،',' · ');$('#stage-a-score').textContent=fa(state.scoreA);$('#stage-b-score').textContent=fa(state.scoreB);$('#stage-a-earned').textContent=`${fa(state.cashA)} ريال`;$('#stage-b-earned').textContent=`${fa(state.cashB)} ريال`;$('#stage-round').textContent=state.status==='finished'?'ختام المسابقة':state.status==='fast'?`أسرع إجابة · ${fa(state.fastIndex+1)} من ٥`:state.status==='playing'?`السؤال ${fa(state.round+1)} من ${fa(state.questions.length)}`:'استعدوا للتحدي';$('#stage-question-text').textContent=state.status==='finished'?'مبارك للفائزين، وشكراً لمشاركتكم!':state.status==='fast'?(state.fastQuestionVisible?fastQuestions[state.fastIndex%fastQuestions.length].question:'فقرة أسرع إجابة · استعدوا'):(q&&state.questionVisible?q.question:'أهلاً بكم في '+state.title);$('#stage-category').textContent=state.status==='fast'?'⚡ فقرة أسرع إجابة':q&&state.questionVisible?q.category:'✦ رمضان يجمعنا ✦';$('#stage-options').innerHTML=state.status==='fast'?(state.fastOptionsEnabled?fastQuestions[state.fastIndex%fastQuestions.length].options.map((o,i)=>'<div class="stage-option"><em>'+['أ','ب','ج','د'][i]+'</em>'+escapeHtml(o)+'</div>').join(''):''):q&&state.questionVisible?q.options.map((o,i)=>'<div class="stage-option"><em>'+['أ','ب','ج','د','هـ','و'][i]+'</em>'+escapeHtml(o)+'</div>').join(''):'';$('#stage-timer').textContent=state.questionVisible&&state.timerRunning?fa(state.remaining):state.status==='fast'&&state.fastOwner?fa(state.fastRemaining):'';renderStageResult();$('#stage-footer').textContent=state.status==='finished'?`${state.teamA} ${fa(state.scoreA)} · ${state.teamB} ${fa(state.scoreB)}`:'مسابقة رمضانية للعائلة والأصدقاء';$('#stage-fast-invite').classList.toggle('visible',state.status==='playing');$('#fast-a-name').textContent=state.teamA;$('#fast-b-name').textContent=state.teamB;$('#helps-a').textContent=fa(state.helpsA);$('#helps-b').textContent=fa(state.helpsB);$('#fast-penalty').value=state.fastPenalty;$('#fast-time').value=state.fastTime;$('#fast-start').disabled=!!state.fastUsed;$('#fast-start').textContent=state.fastUsed?(state.status==='fast'?'الفقرة جارية':'اكتملت الفقرة'):'ابدأ الفقرة ⚡';$('#fast-options-toggle').textContent=`أظهر الخيارات للفريق (${fa(+$('#option-cost').value||25)} ريال)`;$('#fast-progress').textContent=`السؤال ${fa(state.fastIndex+1)} من ٥`;let fq=fastQuestions[state.fastIndex%fastQuestions.length];$('#fast-question').textContent=state.fastOpen?fq.question:'افتح السؤال لتفعيل أولوية الإجابة';$('#fast-answer').textContent=state.answerVisible?fq.answer:'الإجابة مخفية عن شاشة العرض';$('#priority-status').textContent=state.fastOwner?`الأولوية لـ ${state.fastOwner} · ${fa(state.fastRemaining)} ث`:(state.fastOpen?'اضغطوا الآن لطلب الأولوية':'الأولوية مغلقة');$('#priority-status').classList.toggle('open',state.fastOpen);$('#room-label').textContent=room;$('#room-code').textContent=room;$('#stage-url').value=location.href.split('?')[0]+'?view=stage&room='+room;$('#host-url').value=location.href.split('?')[0]+'?room='+room;for(const [id,team] of [['qr-a','a'],['qr-b','b']]){let url=location.href.split('?')[0]+`?join=${team}&room=${room}`;$('#'+id).innerHTML=`<a href="${url}" title="افتح صفحة الفريق"><img alt="رمز فريق ${team==='a'?'الأول':'الثاني'}" width="148" height="148" src="https://api.qrserver.com/v1/create-qr-code/?size=148x148&data=${encodeURIComponent(url)}"></a>`}}
for(const [question,options] of [
['ما أصغر عظمة في جسم الإنسان؟',['عظمة الركاب في الأذن','عظمة المطرقة في الأذن','عظمة السندان في الأذن','عظمة الشظية','عظمة الزورقية','عظمة الترقوة']],
['ما اسم تحول المادة من الحالة الصلبة إلى الغازية مباشرة؟',['التسامي','التبخر','التكاثف','الترسب','الانصهار','التجمد']],
['أي معدن يكون سائلاً في درجة حرارة الغرفة؟',['الزئبق','الغاليوم','السيزيوم','الحديد','النحاس','الألومنيوم']],
['ما وحدة قياس القوة؟',['النيوتن','الجول','الباسكال','الكولوم','الواط','الأوم']],
['ما وحدة قياس شدة التيار الكهربائي؟',['الأمبير','الفولت','الواط','الأوم','الكولوم','التسلا']]
]){const q=QUESTIONS.find(item=>item.question===question);if(q)q.options=options}
const fastQuestions=[{question:'ما اسم المعاهدة التي أنهت الحرب العالمية الأولى رسمياً؟',answer:'معاهدة فرساي',options:['معاهدة فرساي','معاهدة سيفر','معاهدة لوزان','معاهدة تريانون']},{question:'ما العنصر الأكثر وفرة في الغلاف الجوي للأرض؟',answer:'النيتروجين',options:['النيتروجين','الأكسجين','الأرجون','ثاني أكسيد الكربون']},{question:'ما المدينة التي كانت عاصمة الدولة العباسية؟',answer:'بغداد',options:['بغداد','دمشق','سامراء','الكوفة']},{question:'كم عدد العظام في جسم الإنسان البالغ تقريباً؟',answer:'206 عظمة',options:['206 عظمة','201 عظمة','208 عظمة','212 عظمة']},{question:'ما اسم أعمق نقطة معروفة في محيطات العالم؟',answer:'تشالنجر ديب',options:['تشالنجر ديب','حوض تونغا','خندق بورتوريكو','خندق جاوة']}];
function notify(msg){let t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastId);toastId=setTimeout(()=>t.classList.remove('show'),2300)}
function playStageCue(kind){if(!isStage||!stageAudioUnlocked)return;if(kind==='question'){const a=stageSounds.question;a.currentTime=0;a.play().catch(()=>{});return}if(kind==='tick')return;try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();let now=audioCtx.currentTime,notes={correct:[523,659,784,1046],wrong:[330,247,196],final:[392,523,659,784,1046]}[kind]||[523];notes.forEach((freq,i)=>{let o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';o.frequency.setValueAtTime(freq,now+i*.12);g.gain.setValueAtTime(.0001,now+i*.12);g.gain.exponentialRampToValueAtTime(.1,now+i*.12+.025);g.gain.exponentialRampToValueAtTime(.0001,now+i*.12+.28);o.connect(g).connect(audioCtx.destination);o.start(now+i*.12);o.stop(now+i*.12+.3)})}catch{}}
function syncStageAudio(){if(!isStage)return;const shouldPlay=stageAudioUnlocked&&((state.questionVisible&&state.timerRunning)||(state.status==='fast'&&!!state.fastOwner&&state.fastRemaining>0));for(const key of ['tick','tension']){const a=stageSounds[key];if(shouldPlay&&a.paused)a.play().catch(()=>{});else if(!shouldPlay&&!a.paused){a.pause();a.currentTime=0}}}
function sound(kind){if(isStage){playStageCue(kind);return}state.soundCue={kind,id:String(Date.now())+'-'+Math.random()};persist()}
const playedCueIds=new Set();let lastResultAudioKey='';
function receiveState(incoming){
  if(!incoming)return;
  const merged=mergeIncoming(incoming);
  if(merged===state)return;
  state=merged;
  const cue=state.soundCue;
  const resultKey=state.status==='finished'?'final:'+String(state.mainFlowSession||state.title):
    state.resultType?['result',state.mainFlowSession,state.status,state.round,state.fastToken,state.fastIndex,state.fastPhase,state.resultType].join(':'):'';
  if(!resultKey)lastResultAudioKey='';
  if(isStage&&cue?.id&&cue.id!==lastSoundCueId&&!playedCueIds.has(cue.id)){
    lastSoundCueId=cue.id;playedCueIds.add(cue.id);
    if(playedCueIds.size>200)playedCueIds.delete(playedCueIds.values().next().value);
    if(!['correct','wrong','final'].includes(cue.kind)||!resultKey||resultKey!==lastResultAudioKey){
      if(['correct','wrong','final'].includes(cue.kind))lastResultAudioKey=resultKey;
      playStageCue(cue.kind);
    }
  }else if(cue?.id)lastSoundCueId=cue.id;
  render();
}
function showPanel(id){$$('.panel').forEach(p=>p.classList.remove('active'));$('#panel-'+id).classList.add('active');$$('.side-link,.mobile-dock button').forEach(b=>b.classList.toggle('selected',b.dataset.panel===id))}
$$('[data-panel]').forEach(b=>b.onclick=()=>showPanel(b.dataset.panel));$$('.nav-btn').forEach(b=>b.onclick=()=>{let stage=b.dataset.view==='stage';$('#host-view').classList.toggle('hidden',stage);$('#stage-view').classList.toggle('hidden',!stage);$('.mobile-dock').classList.toggle('hidden',stage);$$('.nav-btn').forEach(x=>x.classList.toggle('active',x===b))});
let cats=[...new Set(QUESTIONS.map(q=>q.category))];$('#category-filter').innerHTML+=[...cats].map(c=>`<option>${c}</option>`).join('');$('#search-questions').oninput=renderQuestions;$('#category-filter').onchange=renderQuestions;$('#question-count').onchange=()=>{renderQuestions();updateSelection()};$('#clear-selection').onclick=()=>{selected.clear();renderQuestions();updateSelection()};for(const [id,key] of [['contest-name','title'],['team-a','teamA'],['team-b','teamB'],['members-a','membersA'],['members-b','membersB']])$('#'+id).addEventListener('change',()=>{state[key]=$('#'+id).value;persist()});
$('#start-game').onclick=()=>{if(selected.size!==+$('#question-count').value){notify(`اختر ${fa(+$('#question-count').value)} سؤالاً بالضبط`);return}let qs=[...selected].map(id=>QUESTIONS.find(q=>q.id===id));if((+$('#prize-total').value||0)<(+$('#prize-min').value||0)*qs.length){notify('إجمالي الجوائز أقل من مجموع الحد الأدنى للأسئلة');return}state.title=$('#contest-name').value||'مسابقة أبو بسام الرمضانية ٢';state.teamA=$('#team-a').value||'الفريق الأول';state.teamB=$('#team-b').value||'الفريق الثاني';state.membersA=$('#members-a').value;state.membersB=$('#members-b').value;state.questions=qs;state.prizes=payouts(qs);state.answerTime=+$('#answer-time').value||20;state.fastTime=Math.min(20,Math.max(5,+$('#fast-time').value||10));state.remaining=state.answerTime;state.timerRunning=false;state.round=0;state.usedQuestionIds=[];state.replacementPrizes=[];state.scoreA=0;state.scoreB=0;state.cashA=0;state.cashB=0;state.fastUsed=false;state.fastToken='';state.status='playing';state.questionVisible=false;state.answerVisible=false;state.result='';persist();showPanel('play');notify('بدأت المسابقة، جاهزون؟');sound('question')};
$('#next-question').onclick=()=>{if(state.status==='finished')return;if(state.round>=state.questions.length){state.status='finished';state.questionVisible=false;state.result='';sound('final');persist();return}state.questionVisible=true;state.answerVisible=false;state.result='';state.resultType='';state.remaining=state.answerTime;sound('question');persist()};$('#reveal-answer').onclick=()=>{state.answerVisible=!state.answerVisible;persist()};
function stopTimer(){if(timerId){clearInterval(timerId);timerId=null}state.timerRunning=false;$('#timer-toggle').textContent='ابدأ المؤقت';render()}$('#timer-toggle').onclick=()=>{if(timerId){stopTimer();persist();return}if(!state.questionVisible){notify('اعرض السؤال أولاً');return}state.timerRunning=true;persist();timerId=setInterval(()=>{state.remaining--;if(state.remaining<=0){state.remaining=0;stopTimer();state.result='انتهى الوقت';state.resultType='wrong';state.resultPoints=0;state.resultCash=0;sound('wrong')}persist()},1000);render()};
function award(team){if(!state.questionVisible)return;let prize=state.prizes[state.round]||0;if(team==='a'){state.scoreA+=100;state.cashA+=prize}else{state.scoreB+=100;state.cashB+=prize}state.result=`إجابة صحيحة! +١٠٠ نقطة · +${fa(prize)} ريال لـ ${team==='a'?state.teamA:state.teamB}`;state.resultType='correct';state.resultPoints=100;state.resultCash=prize;state.answerVisible=true;stopTimer();sound('correct');persist()};$('#award-a').onclick=()=>award('a');$('#award-b').onclick=()=>award('b');$('#wrong-answer').onclick=()=>{state.result='إجابة خاطئة';state.resultType='wrong';state.resultPoints=0;state.resultCash=0;state.answerVisible=true;stopTimer();sound('wrong');persist()};
function startFastRound(){if(state.fastUsed){notify('اكتملت فقرة أسرع إجابة لهذه الجولة');return false}stopTimer();state.fastResume={round:state.round,questionVisible:state.questionVisible,answerVisible:state.answerVisible,result:state.result,resultType:state.resultType};state.stageIntro=false;state.fastIndex=0;state.fastUsed=true;state.fastToken=String(Date.now())+'-'+Math.random().toString(36).slice(2,8);state.fastOpen=false;state.fastQuestionVisible=false;state.fastOwner='';state.fastTime=Math.min(20,Math.max(5,+$('#fast-time').value||10));state.fastRemaining=state.fastTime;state.fastOptionsEnabled=false;state.fastPrizeDiscount=0;state.answerVisible=false;state.status='fast';state.result='';state.resultType='';persist();notify('بدأت فقرة أسرع إجابة');sound('question');return true}$$('#fast-start').onclick=startFastRound;$('#fast-open').onclick=()=>{if(state.status!=='fast'&&!startFastRound())return;state.fastOpen=true;state.fastQuestionVisible=true;state.fastOwner='';state.fastRemaining=state.fastTime;state.fastOptionsEnabled=false;state.fastPrizeDiscount=0;state.answerVisible=false;state.result='';state.resultType='';persist();sound('question')};$('#fast-close').onclick=()=>{state.fastOpen=false;persist()};$('#fast-options-toggle').onclick=()=>{if(!state.fastOwner){notify('افتح السؤال وانتظر أولوية أحد الفريقين أولاً');return}if(state.fastOptionsEnabled){notify('تم تفعيل الخيارات لهذا السؤال');return}state.fastOptionsEnabled=true;state.fastPrizeDiscount=+$('#option-cost').value||25;state.result=`تم تفعيل الخيارات · خصم ${fa(state.fastPrizeDiscount)} ريال من جائزة السؤال`;persist();sound('question')};async function priority(t){if(!state.fastOpen||state.fastOwner){notify(state.fastOwner?'تم حجز الأولوية بالفعل':'الأولوية مغلقة');return}const owner=t==='a'?state.teamA:state.teamB,claimed={...state,fastOwner:owner,fastOpen:false,fastRemaining:state.fastTime};if(supa){const {data,error}=await supa.from('ramadan_rooms').update({payload:claimed}).eq('room_id',room).contains('payload',{fastOpen:true,fastOwner:''}).select('room_id');if(error){notify('تعذر حجز الأولوية، حاول مجدداً');return}if(!data?.length){notify('الفريق الآخر سبقك للأولوية');return}}state=claimed;persist();sound('correct');if(fastTimerId)clearInterval(fastTimerId);let left=state.fastTime;fastTimerId=setInterval(()=>{left--;state.fastRemaining=Math.max(left,0);persist();if(left<=0){clearInterval(fastTimerId);fastTimerId=null}},1000)}$('#priority-a').onclick=()=>priority('a');$('#priority-b').onclick=()=>priority('b');$('#fast-correct').onclick=()=>{if(!state.fastOwner){notify('ما فيه فريق أخذ الأولوية');return}let prize=Math.max(0,(state.prizes[state.fastIndex]||100)-(state.fastOptionsEnabled?state.fastPrizeDiscount:0));if(state.fastOwner===state.teamA){state.scoreA+=100;state.cashA+=prize}else{state.scoreB+=100;state.cashB+=prize}state.answerVisible=true;state.fastOpen=false;state.resultType='correct';state.resultPoints=100;state.resultCash=prize;state.result=`إجابة صحيحة! +١٠٠ نقطة · +${fa(prize)} ريال`;if(fastTimerId){clearInterval(fastTimerId);fastTimerId=null}sound('correct');persist()};$('#fast-wrong').onclick=()=>{if(!state.fastOwner)return;let penalty=+$('#fast-penalty').value||0;if(state.fastOwner===state.teamA)state.scoreA=Math.max(0,state.scoreA-penalty);else state.scoreB=Math.max(0,state.scoreB-penalty);state.answerVisible=true;state.fastOwner='';state.fastOpen=false;state.resultType='wrong';state.resultPoints=-penalty;state.resultCash=0;state.result=`إجابة خاطئة · خصم ${fa(penalty)} نقطة`;if(fastTimerId){clearInterval(fastTimerId);fastTimerId=null}sound('wrong');persist()};$('#fast-next').onclick=()=>{if(fastTimerId){clearInterval(fastTimerId);fastTimerId=null}state.fastIndex++;state.fastOpen=false;state.fastQuestionVisible=false;state.fastOwner='';state.fastRemaining=state.fastTime;state.fastOptionsEnabled=false;state.fastPrizeDiscount=0;state.answerVisible=false;state.resultType='';if(state.fastIndex>=5){state.fastIndex=0;state.status='playing';state.fastOpen=false;state.fastOwner='';state.fastToken='';if(state.fastResume){state.round=state.fastResume.round;state.questionVisible=state.fastResume.questionVisible;state.answerVisible=state.fastResume.answerVisible;state.result='انتهت فقرة أسرع إجابة';state.resultType='';state.fastResume=null}notify('اكتملت أسئلة فقرة أسرع إجابة')}persist()};$$('[data-sound]').forEach(b=>b.onclick=()=>sound(b.dataset.sound));$('#open-stage').onclick=()=>window.open($('#stage-url').value,'_blank','noopener');
if(state.title==='ليالي الهلال')state.title='مسابقة أبو بسام الرمضانية ٢';if(state.teamA==='فريق الهلال')state.teamA='فريق أبو بسام';if(state.teamB==='فريق النجوم')state.teamB='فريق الأبطال';const joinTeam=new URLSearchParams(location.search).get('join'),joinToken=new URLSearchParams(location.search).get('fast');if(new URLSearchParams(location.search).get('view')==='stage'){$('#host-view').classList.add('hidden');$('#stage-view').classList.remove('hidden');$('#nav').classList.add('hidden');$('.mobile-dock').classList.add('hidden')}if(joinTeam==='a'||joinTeam==='b'){$('#host-view').classList.add('hidden');$('#stage-view').classList.add('hidden');$('#join-view').classList.remove('hidden');$('#nav').classList.add('hidden');$('.mobile-dock').classList.add('hidden');$('#join-team-name').textContent=joinTeam==='a'?state.teamA:state.teamB;$('#join-priority').onclick=()=>{if(state.status!=='fast'||joinToken!==state.fastToken){notify('انتهت فقرة أسرع إجابة');return}priority(joinTeam)};const oldRender=render;render=()=>{oldRender();const team=joinTeam==='a'?state.teamA:state.teamB,valid=state.status==='fast'&&joinToken===state.fastToken,isOwner=valid&&state.fastOwner===team;$('#join-team-name').textContent=team;$('#join-priority').disabled=!valid||!state.fastOpen||!!state.fastOwner;$('#join-priority').classList.toggle('is-owner',isOwner);$('#join-priority').textContent=!valid?'انتهت فقرة أسرع إجابة':isOwner?'الأولوية لك':state.fastOwner?'الأولوية للخصم':state.fastOpen?'اطلب أولوية الإجابة':'انتظر فتح السؤال';$('#join-timer').textContent=!valid?'انتهت الفقرة':isOwner?fa(state.fastRemaining)+' ث':state.fastOwner?'الخصم يجيب الآن':'—'}}const renderBase=render;render=()=>{renderBase();const isFast=state.status==='fast',current=isFast?fastQuestions[state.fastIndex%fastQuestions.length]:state.questions[state.round],prize=isFast?Math.max(0,(state.prizes[state.fastIndex]||0)-(state.fastOptionsEnabled?state.fastPrizeDiscount:0)):state.prizes[state.round];$('#stage-prize').innerHTML='جائزة السؤال <b>'+(current&&prize?fa(prize)+' ريال':'—')+'</b>';document.querySelector('#stage-view').classList.toggle('fast-mode',isFast);for(const [side,team] of [['a',state.teamA],['b',state.teamB]]){const active=isFast&&state.fastOwner===team,card=document.querySelector('.team-'+(side==='a'?'gold':'blue')),indicator=document.querySelector('#stage-'+side+'-priority'),qr=document.querySelector('#stage-qr-'+side);card.classList.toggle('prioritized',active);indicator.textContent=active?'الأولوية لهذا الفريق':'';indicator.classList.toggle('active',active);qr.classList.toggle('hidden',!isFast);if(isFast){const url=location.href.split('?')[0]+'?join='+side+'&room='+room+'&fast='+encodeURIComponent(state.fastToken);qr.replaceChildren(makeTeamQr(url,side))}}$('.stage-question').classList.toggle('prize-intro',!!state.stageIntro);syncStageAudio();if(state.stageIntro){$('#stage-category').textContent='✦ قيمة جائزة السؤال ✦';$('#stage-question-text').textContent='';$('#stage-options').innerHTML=''}};let introTimer=null;$('#next-question').onclick=()=>{if(state.status==='finished')return;stopTimer();if(!state.questions.length){notify('اختر الأسئلة أولاً');return}if(state.questionVisible){const current=state.questions[state.round];if(current&&!state.usedQuestionIds.includes(current.id)){state.usedQuestionIds.push(current.id);if(!state.answerVisible)state.replacementPrizes.push(state.prizes[state.round]||0)}const next=state.round+1;if(next<state.questions.length)state.round=next;else if(state.replacementPrizes.length){const pool=QUESTIONS.filter(q=>!selected.has(q.id)&&!state.usedQuestionIds.includes(q.id));if(pool.length){const replacement=pool[Math.floor(Math.random()*pool.length)];state.questions.push(replacement);state.prizes.push(state.replacementPrizes.shift());state.round=state.questions.length-1}else{state.status='finished';state.questionVisible=false;state.stageIntro=false;state.result='انتهت الأسئلة المتاحة';sound('final');persist();return}}else{state.status='finished';state.questionVisible=false;state.stageIntro=false;state.result='';sound('final');persist();return}}state.questionVisible=true;state.answerVisible=false;state.result='';state.remaining=state.answerTime;state.timerRunning=false;state.stageIntro=true;sound('question');persist();clearTimeout(introTimer);introTimer=setTimeout(()=>{state.stageIntro=false;persist()},4500)};const startAction=$('#start-game').onclick;$('#start-game').onclick=()=>{state.stageIntro=false;clearTimeout(introTimer);startAction()};for(const id of ['award-a','award-b','wrong-answer','reveal-answer']){const action=$('#'+id).onclick;$('#'+id).onclick=()=>{state.stageIntro=false;clearTimeout(introTimer);action()}}renderQuestions();render();// Cross-device room sync
const bc=new BroadcastChannel('ramadan-'+room);bc.onmessage=e=>receiveState(e.data);if(isStage){lastSoundCueId=state.soundCue?.id||null;document.querySelector('#stage-view').addEventListener('pointerdown',()=>{stageAudioUnlocked=true;syncStageAudio()},{once:true});$('#stage-audio-enable').onclick=()=>{stageAudioUnlocked=true;playStageCue('question');$('#stage-audio-enable').classList.add('hidden');syncStageAudio()}}
syncStatus('جارٍ الاتصال بخدمة المزامنة…');
import('https://esm.sh/@supabase/supabase-js@2').then(({createClient})=>{supa=createClient(sbUrl,sbKey);supa.channel('room-'+room).on('postgres_changes',{event:'*',schema:'public',table:'ramadan_rooms',filter:'room_id=eq.'+room},p=>{if(p.new?.payload){receiveState(p.new.payload);try{localStorage.setItem('ramadan_state',JSON.stringify(state))}catch{};render()}}).subscribe((status,error)=>{if(status==='SUBSCRIBED')syncStatus('المزامنة الحية متصلة · الغرفة '+room);else if(status==='CHANNEL_ERROR'||status==='TIMED_OUT'||status==='CLOSED')syncStatus('تعذر الاتصال الحي: '+(error?.message||status))});supa.from('ramadan_rooms').select('payload').eq('room_id',room).maybeSingle().then(({data,error})=>{if(error)syncStatus('تعذر قراءة الجولة: '+error.message);else if(data?.payload){state=mergeIncoming(data.payload);try{localStorage.setItem('ramadan_state',JSON.stringify(state))}catch{};render();syncStatus('تم تحميل الجولة · المزامنة متصلة')}else syncStatus('الخدمة متصلة · ابدأ الجولة من لوحة التحكم')}).catch(e=>syncStatus('تعذر قراءة الجولة: '+e.message))}).catch(e=>syncStatus('تعذر تحميل خدمة المزامنة: '+e.message));

// One exact budget covers the selected questions and all five fast questions.
function budgetRanks(questions){
  const levels=['سهل','متوسط','صعب'].filter(d=>questions.some(q=>q.difficulty===d));
  return questions.map(q=>Math.max(0,levels.indexOf(q.difficulty)));
}
function minimumAllocation(questions,min){
  const base=Math.ceil(min/5);
  return budgetRanks(questions).reduce((sum,rank)=>sum+base+rank,0)*5;
}
function allocateQuestions(questions,total,min){
  if(!questions.length)return [];
  const ranks=budgetRanks(questions),base=Math.ceil(min/5),units=Math.round(total/5);
  const baseline=ranks.map(r=>base+r),extra=units-baseline.reduce((a,b)=>a+b,0);
  if(extra<0||total%5!==0)throw Error('الميزانية لا تكفي لتوزيع الجوائز حسب الصعوبة');
  const weights=ranks.map(r=>r+1),sum=weights.reduce((a,b)=>a+b,0);
  const shares=weights.map(w=>Math.floor(extra*w/sum));
  let remainder=extra-shares.reduce((a,b)=>a+b,0);
  const order=ranks.map((rank,i)=>({rank,i})).sort((a,b)=>b.rank-a.rank||a.i-b.i);
  for(let i=0;i<remainder;i++)shares[order[i].i]++;
  return baseline.map((n,i)=>(n+shares[i])*5);
}
function allocateCombinedBudget(mainQuestions,total,min,includeFast=true){
  const all=[...mainQuestions,...(includeFast?fastQuestions.map(q=>({...q,difficulty:'صعب'})):[])];
  return allocateQuestions(all,total,min);
}
const originalStartGame=$('#start-game').onclick;
$('#start-game').onclick=()=>{
  const total=Number($('#prize-total').value),min=Number($('#prize-min').value)||0;
  const includeFast=true,qs=[...selected].map(id=>QUESTIONS.find(q=>q.id===id)).filter(Boolean);
  const all=[...qs,...(includeFast?fastQuestions.map(q=>({...q,difficulty:'صعب'})):[])];
  if(!Number.isFinite(total)||total%5!==0){notify('إجمالي الميزانية يجب أن يكون من مضاعفات ٥ ريالات');return}
  if(total<minimumAllocation(all,min)){notify('الميزانية المطلوبة للحد الأدنى وتدرج الصعوبة '+fa(minimumAllocation(all,min))+' ريال');return}
  originalStartGame();
  if(state.status!=='playing')return;
  const allPayouts=allocateCombinedBudget(state.questions,total,min,includeFast),mainCount=state.questions.length;
  state.prizeBudget=total;state.prizeMinimum=Math.ceil(min/5)*5;state.fastIncluded=includeFast;
  state.mainQuestionCount=mainCount;state.prizes=allPayouts.slice(0,mainCount);state.fastPrizes=allPayouts.slice(mainCount);state.resultType='';state.result='';persist();
};

function budgetLeft(){return Math.max(0,(Number(state.prizeBudget)||0)-(Number(state.cashA)||0)-(Number(state.cashB)||0))}
function remainingCount(){return state.status==='fast'?Math.max(0,5-(Number(state.fastIndex)||0)):Math.max(0,(Number(state.mainQuestionCount)||state.questions.length)-(Number(state.round)||0))}
function roundNotice(left){return left===1?'السؤال الأخير':left===2?'باقي سؤالان':left===3?'باقي ثلاثة أسئلة':''}
const renderWithBudget=render;
render=()=>{
  renderWithBudget();
  const budget=Number(state.prizeBudget)||0,left=budgetLeft(),used=Math.max(0,budget-left),mainCount=Number(state.mainQuestionCount)||state.questions.length;
  $('#prize-progress').textContent=budget?`المتبقي ${fa(left)} ريال من ${fa(budget)} · صُرف ${fa(used)} ريال · ${fa(mainCount)} أساسي + ٥ سريعة`:'سيُوزّع الإجمالي بدقة على الأسئلة الأساسية والخمسة السريعة';
  $('#allocation-label').textContent=budget?`توزيع دقيق · ${fa(budget)} ريال على ${fa(mainCount+5)} سؤالاً`:`يشمل أسئلة الجولة الأساسية والخمسة السريعة`;
  const leftQuestions=remainingCount(),notice=roundNotice(leftQuestions);
  if(notice&&state.questionVisible&&state.status==='playing')$('#stage-round').textContent=`${notice} · من ${fa(mainCount)}`;
  else if(notice&&state.fastQuestionVisible&&state.status==='fast')$('#stage-round').textContent=`${notice} · فقرة أسرع إجابة`;
  $('#stage-round').style.color=notice?'#fff0a8':'';$('#stage-round').style.borderColor=notice?'#f2d36f':'';
  const isFast=state.status==='fast',current=isFast?fastQuestions[state.fastIndex%fastQuestions.length]:state.questions[state.round],prize=isFast?(state.fastPrizes?.[state.fastIndex]||0):state.prizes[state.round];
  $('#stage-prize').innerHTML='جائزة السؤال <b>'+(current&&prize?fa(prize)+' ريال':'—')+'</b>';
  $('#active-prize').textContent=current&&prize?`${fa(prize)} ريال`:'—';
};

let resultAdvanceTimer=null,lastRoundNotice='';
function scheduleResultAdvance(){clearTimeout(resultAdvanceTimer);resultAdvanceTimer=setTimeout(()=>{if(state.resultType==='correct'||state.resultType==='wrong')$('#next-question').click()},4200)}
function announceRound(){const left=remainingCount(),notice=roundNotice(left);if(!notice)return;const key=`${state.status}-${state.status==='fast'?state.fastIndex:state.round}-${notice}`;if(key===lastRoundNotice)return;lastRoundNotice=key;notify(notice);}
const originalNextQuestion=$('#next-question').onclick;
$('#next-question').onclick=()=>{clearTimeout(resultAdvanceTimer);originalNextQuestion();announceRound();render()};
for(const id of ['award-a','award-b','wrong-answer']){const old=$('#'+id).onclick;$('#'+id).onclick=()=>{clearTimeout(resultAdvanceTimer);old();if(state.resultType==='correct'||state.resultType==='wrong')scheduleResultAdvance()}}
const originalFastOpen=$('#fast-open').onclick;
$('#fast-open').onclick=()=>{originalFastOpen();announceRound();render()};
$('#fast-correct').onclick=()=>{
  if(!state.fastOwner){notify('ما فيه فريق أخذ الأولوية');return}
  const prize=Math.max(0,(state.fastPrizes?.[state.fastIndex]||0)-(state.fastOptionsEnabled?state.fastPrizeDiscount:0));
  if(state.fastOwner===state.teamA){state.scoreA+=150;state.cashA+=prize}else{state.scoreB+=150;state.cashB+=prize}
  state.answerVisible=true;state.fastOpen=false;state.resultType='correct';state.resultPoints=150;state.resultCash=prize;state.result=`إجابة صحيحة! +١٥٠ نقطة · +${fa(prize)} ريال`;
  if(fastTimerId){clearInterval(fastTimerId);fastTimerId=null}sound('correct');persist();
};

// Fast round uses the same combined budget allocation but its own five entries.
const previousFastNext=$('#fast-next').onclick;
$('#fast-next').onclick=()=>{clearTimeout(resultAdvanceTimer);previousFastNext()};

// Keep the countdown and result sounds on the TV display only.
let tickAudioTimer=null,suspenseOsc=[];
const liveTones=new Set();
function stopStageTones(){for(const tone of liveTones){try{tone.stop()}catch{}}liveTones.clear()}
function audioTone(freq,duration,volume=.04,type='sine',when=0){if(!audioCtx||!stageAudioUnlocked)return;const now=audioCtx.currentTime+when,o=audioCtx.createOscillator(),g=audioCtx.createGain();liveTones.add(o);o.onended=()=>liveTones.delete(o);o.type=type;o.frequency.setValueAtTime(freq,now);g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(volume,now+.015);g.gain.exponentialRampToValueAtTime(.0001,now+duration);o.connect(g).connect(audioCtx.destination);o.start(now);o.stop(now+duration+.03)}
function clockTick(){if(!audioCtx||!stageAudioUnlocked)return;const now=audioCtx.currentTime;audioTone(145,.045,.11,'square');audioTone(78,.065,.07,'triangle',.025);}
function applause(){if(!audioCtx||!stageAudioUnlocked)return;const length=Math.floor(audioCtx.sampleRate*2.8),buffer=audioCtx.createBuffer(1,length,audioCtx.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<length;i++){const envelope=Math.sin(Math.PI*i/length)*(.38+Math.random()*.62);data[i]=(Math.random()*2-1)*envelope}const src=audioCtx.createBufferSource(),filter=audioCtx.createBiquadFilter(),gain=audioCtx.createGain();src.buffer=buffer;filter.type='highpass';filter.frequency.value=700;gain.gain.value=.32;src.connect(filter).connect(gain).connect(audioCtx.destination);src.start()}
playStageCue=function(kind){if(!isStage||!stageAudioUnlocked)return;audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();if(kind==='question'){audioTone(392,.22,.05,'sine');audioTone(523,.3,.07,'sine',.12);audioTone(784,.55,.085,'triangle',.24);return}if(kind==='correct'){[523,659,784,1046].forEach((n,i)=>audioTone(n,.42,.08,'triangle',i*.11));applause();return}if(kind==='wrong'){audioTone(370,.28,.09,'sawtooth');audioTone(247,.42,.1,'sawtooth',.24);audioTone(165,.58,.1,'triangle',.48);return}if(kind==='final'){[392,523,659,784,1046].forEach((n,i)=>audioTone(n,.5,.085,'triangle',i*.13));applause()}};
syncStageAudio=function(){if(!isStage)return;const active=stageAudioUnlocked&&state.status==='playing'&&state.questionVisible&&state.timerRunning;if(active&&!tickAudioTimer){audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();const low=audioCtx.createOscillator(),gain=audioCtx.createGain();low.type='sine';low.frequency.value=52;gain.gain.value=.018;low.connect(gain).connect(audioCtx.destination);low.start();suspenseOsc=[low,gain];clockTick();tickAudioTimer=setInterval(clockTick,1000)}else if(!active&&tickAudioTimer){clearInterval(tickAudioTimer);tickAudioTimer=null;suspenseOsc[0]?.stop();suspenseOsc=[]}};

// A result stays up briefly, then the next question is revealed automatically.
const oldTimerToggle=$('#timer-toggle').onclick;
$('#timer-toggle').onclick=()=>{
  if(timerId){stopTimer();persist();return}
  if(!state.questionVisible){notify('اعرض السؤال أولاً');return}
  state.timerRunning=true;persist();timerId=setInterval(()=>{state.remaining--;if(state.remaining<=0){state.remaining=0;stopTimer();state.result='انتهى الوقت';state.resultType='wrong';state.resultPoints=0;state.resultCash=0;sound('wrong');scheduleResultAdvance()}persist()},1000);render();
};
render();

function finishCompetition(){
  if(timerId){clearInterval(timerId);timerId=null}if(fastTimerId){clearInterval(fastTimerId);fastTimerId=null}clearTimeout(resultAdvanceTimer);
  state.status='finished';state.questionVisible=false;state.timerRunning=false;state.stageIntro=false;state.result='';state.resultType='';sound('final');persist();render();
}
function finalMemberNames(value){const names=Array.isArray(value)?value:String(value||'').split(/[،,؛\n·/]/);return [String(names[0]||'').trim()||'العضو الأول',String(names[1]||'').trim()||'العضو الثاني']}
function moneyText(value){return new Intl.NumberFormat('ar-SA',{maximumFractionDigits:2}).format(Number(value)||0)+' ريال'}
function fillFinalCard(id,rank,team,members,score,cash){
  const card=$('#'+id);card.replaceChildren();const place=document.createElement('div');place.className='final-place';place.textContent=rank;const title=document.createElement('h3');title.textContent=team;const playerLine=document.createElement('p');playerLine.className='final-members';for(const name of finalMemberNames(members)){const item=document.createElement('span');item.textContent=name;playerLine.append(item)};const points=document.createElement('strong');points.className='final-score';points.textContent=fa(score)+' نقطة';const total=document.createElement('div');total.className='final-total';total.textContent='إجمالي الجائزة: '+moneyText(cash);const split=document.createElement('div');split.className='final-split';for(const name of finalMemberNames(members)){const row=document.createElement('span'),label=document.createElement('span'),amount=document.createElement('b');label.textContent=name+' · ٥٠٪';amount.textContent=moneyText(cash/2);row.append(label,amount);split.append(row)}card.append(place,title,playerLine,points,total,split)
}
function renderFinishScreen(){
  const done=state.status==='finished',final=$('#stage-final'),question=$('.stage-question'),scores=$('.stage-scores');
  final.classList.toggle('hidden',!done);question.classList.toggle('hidden',done);scores.classList.toggle('hidden',done);
  if(!done)return;
  const tie=state.scoreA===state.scoreB,aFirst=state.scoreA>=state.scoreB;
  fillFinalCard('final-first',tie?'تعادل · المركز الأول':'المركز الأول',aFirst?state.teamA:state.teamB,aFirst?(state.memberNamesA||state.membersA):(state.memberNamesB||state.membersB),aFirst?state.scoreA:state.scoreB,aFirst?state.cashA:state.cashB);
  fillFinalCard('final-second',tie?'تعادل · المركز الثاني':'المركز الثاني',aFirst?state.teamB:state.teamA,aFirst?(state.memberNamesB||state.membersB):(state.memberNamesA||state.membersA),aFirst?state.scoreB:state.scoreA,aFirst?state.cashB:state.cashA);
  $('#stage-final-budget').textContent='إجمالي ميزانية المسابقة: '+moneyText(state.prizeBudget||0);
  $('#stage-round').textContent='ختام المسابقة';
}
const beforeFinishRender=render;
render=()=>{beforeFinishRender();renderFinishScreen();const timer=$('#stage-timer');if(!timer.dataset.placed){$('.stage-category').after(timer);timer.dataset.placed='1'}const show=state.status==='playing'&&state.questionVisible&&state.timerRunning||state.status==='fast'&&!!state.fastOwner&&state.fastRemaining>0;timer.textContent=show?fa(state.status==='fast'?state.fastRemaining:state.remaining):'';timer.classList.toggle('timer-live',!!show)};
const beforeBudgetNext=$('#next-question').onclick;
$('#next-question').onclick=()=>{if((Number(state.prizeBudget)||0)>0&&budgetLeft()<=0){finishCompetition();return}beforeBudgetNext()};
const beforeFastNext=$('#fast-next').onclick;
$('#fast-next').onclick=()=>{clearTimeout(resultAdvanceTimer);beforeFastNext();if((Number(state.prizeBudget)||0)>0&&budgetLeft()<=0)finishCompetition()};
scheduleResultAdvance=function(){clearTimeout(resultAdvanceTimer);resultAdvanceTimer=setTimeout(()=>{if(state.resultType==='correct'||state.resultType==='wrong'){if(state.status==='fast')$('#fast-next').click();else $('#next-question').click()}},4200)};
const beforeFastWrong=$('#fast-wrong').onclick;
$('#fast-wrong').onclick=()=>{clearTimeout(resultAdvanceTimer);beforeFastWrong();if(state.resultType==='wrong')scheduleResultAdvance()};

// Keep the fast answer controls together in one compact decision panel.
const fastActionRow=$('.fast-stage .host-actions'),fastCorrectButton=$('#fast-correct'),fastWrongButton=$('#fast-wrong'),fastNextButton=$('#fast-next');
if(fastActionRow&&fastCorrectButton&&fastWrongButton&&fastNextButton){const box=document.createElement('div');box.className='fast-adjudication';const label=document.createElement('span');label.className='fast-adjudication-label';label.textContent='اعتماد نتيجة السؤال';box.append(label);const choices=document.createElement('div');choices.className='fast-adjudication-choices';choices.append(fastCorrectButton,fastWrongButton);box.append(choices,fastNextButton);fastActionRow.replaceChildren(box)}

const answerTimeInput=$('#answer-time');answerTimeInput.min='5';answerTimeInput.max='30';answerTimeInput.step='1';
const originalBoundStart=$('#start-game').onclick;
$('#start-game').onclick=()=>{const seconds=Math.min(30,Math.max(5,Number(answerTimeInput.value)||20));answerTimeInput.value=seconds;originalBoundStart();if(state.status==='playing'){state.answerTime=seconds;state.remaining=seconds;persist()}};
render();

// Reveal the first question before advancing, and clear feedback on every reveal.
$('#next-question').onclick=()=>{
  clearTimeout(resultAdvanceTimer);clearTimeout(introTimer);
  if(state.status!=='playing'||!state.questions.length)return;
  if((Number(state.prizeBudget)||0)>0&&budgetLeft()<=0){finishCompetition();return}
  stopTimer();
  if(state.questionVisible){
    const current=state.questions[state.round];
    if(current&&!state.usedQuestionIds.includes(current.id)){
      state.usedQuestionIds.push(current.id);
      if(!state.answerVisible)state.replacementPrizes.push(state.prizes[state.round]||0);
    }
    if(state.round+1<state.questions.length)state.round++;
    else if(state.replacementPrizes.length){
      const seen=new Set([...state.usedQuestionIds,...state.questions.map(q=>q.id)]);
      const pool=QUESTIONS.filter(q=>!seen.has(q.id));
      if(!pool.length){finishCompetition();return}
      state.questions.push(pool[Math.floor(Math.random()*pool.length)]);
      state.prizes.push(state.replacementPrizes.shift());state.round=state.questions.length-1;
    }else{finishCompetition();return}
  }
  state.questionVisible=true;state.answerVisible=false;state.result='';state.resultType='';state.resultPoints=0;state.resultCash=0;
  state.remaining=state.answerTime;state.timerRunning=false;state.stageIntro=true;
  sound('question');persist();announceRound();
  introTimer=setTimeout(()=>{state.stageIntro=false;persist()},4500);
};
$('#fast-start').onclick=startFastRound;
for(const id of ['award-a','award-b','wrong-answer','fast-correct','fast-wrong']){
  const action=$('#'+id).onclick;
  $('#'+id).onclick=()=>{if(state.resultType==='correct'||state.resultType==='wrong'){notify('تم تسجيل النتيجة بالفعل');return}action()};
}
const checkedStart=$('#start-game').onclick;
$('#start-game').onclick=()=>{if(selected.size!==Number($('#question-count').value)){notify('اختر العدد المحدد من الأسئلة أولاً');return}clearTimeout(resultAdvanceTimer);checkedStart()};

const awardFastResult=$('#fast-correct').onclick;
$('#fast-correct').onclick=()=>{awardFastResult();if(state.status==='fast'&&state.resultType==='correct')scheduleResultAdvance()};

// Short, overlapping claps give the celebration a crowd sound.
applause=function(){
  if(!audioCtx||!stageAudioUnlocked)return;
  const rate=audioCtx.sampleRate,length=Math.floor(rate*3),buffer=audioCtx.createBuffer(1,length,rate),samples=buffer.getChannelData(0);
  for(let clap=0;clap<150;clap++){
    const start=Math.floor(Math.random()*rate*2.45),duration=Math.floor(rate*(.025+Math.random()*.055)),strength=.12+Math.random()*.25;
    for(let j=0;j<duration&&start+j<length;j++)samples[start+j]+=(Math.random()*2-1)*Math.exp(-5*j/duration)*strength;
  }
  const source=audioCtx.createBufferSource(),filter=audioCtx.createBiquadFilter(),gain=audioCtx.createGain();
  source.buffer=buffer;filter.type='highpass';filter.frequency.value=750;gain.gain.value=.65;
  source.connect(filter).connect(gain).connect(audioCtx.destination);source.start();
};
let suspenseBeat=0;
clockTick=function(){
  audioTone(150,.045,.10,'square');audioTone(82,.07,.06,'triangle',.025);
  const notes=[110,98,110,123];audioTone(notes[suspenseBeat++%notes.length],.78,.025,'triangle',.06);
};
syncStageAudio=function(){
  if(!isStage)return;
  const active=stageAudioUnlocked&&((state.status==='playing'&&state.questionVisible&&state.timerRunning)||(state.status==='fast'&&!!state.fastOwner&&state.fastRemaining>0));
  if(active&&!tickAudioTimer){
    audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();
    const low=audioCtx.createOscillator(),gain=audioCtx.createGain();low.type='sine';low.frequency.value=58;gain.gain.value=.018;
    low.connect(gain).connect(audioCtx.destination);low.start();suspenseOsc=[low,gain];suspenseBeat=0;clockTick();tickAudioTimer=setInterval(clockTick,1000);
  }else if(!active&&tickAudioTimer){
    clearInterval(tickAudioTimer);tickAudioTimer=null;suspenseOsc[0]?.stop();suspenseOsc=[];
  }
};

// Generate the team codes locally so the TV does not depend on a QR service.
function teamQrCanvas(text){
  const bytes=new TextEncoder().encode(text),size=41,dataCount=136;
  if(bytes.length>134)throw new Error('رابط الفريق طويل جداً');
  const bits=[],put=(value,count)=>{for(let i=count-1;i>=0;i--)bits.push((value>>>i)&1)};
  put(4,4);put(bytes.length,8);for(const byte of bytes)put(byte,8);
  put(0,Math.min(4,dataCount*8-bits.length));while(bits.length%8)bits.push(0);
  const data=[];for(let i=0;i<bits.length;i+=8)data.push(bits.slice(i,i+8).reduce((a,b)=>(a<<1)|b,0));
  for(let pad=0;data.length<dataCount;pad++)data.push(pad%2?0x11:0xec);
  const mul=(a,b)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11d);z^=((b>>>i)&1)*a}return z};
  let gen=[1],root=1;for(let i=0;i<18;i++){const next=Array(gen.length+1).fill(0);gen.forEach((v,j)=>{next[j]^=v;next[j+1]^=mul(v,root)});gen=next;root=mul(root,2)}
  const ecc=block=>{const rem=Array(18).fill(0);for(const byte of block){const f=byte^rem.shift();rem.push(0);for(let j=0;j<18;j++)rem[j]^=mul(gen[j+1],f)}return rem};
  const blocks=[data.slice(0,68),data.slice(68)],checks=blocks.map(ecc),words=[];
  for(let i=0;i<68;i++)for(const block of blocks)words.push(block[i]);
  for(let i=0;i<18;i++)for(const block of checks)words.push(block[i]);
  const grid=Array.from({length:size},()=>Array(size).fill(null)),set=(x,y,v)=>{if(x>=0&&x<size&&y>=0&&y<size)grid[y][x]=!!v};
  for(let i=0;i<size;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
  for(const [cx,cy] of [[3,3],[size-4,3],[3,size-4]])for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));set(cx+dx,cy+dy,d!==2&&d!==4)}
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(34+dx,34+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
  const format=0x77c4,bit=i=>(format>>>i)&1;
  for(let i=0;i<=5;i++)set(8,i,bit(i));set(8,7,bit(6));set(8,8,bit(7));set(7,8,bit(8));
  for(let i=9;i<15;i++)set(14-i,8,bit(i));for(let i=0;i<8;i++)set(size-1-i,8,bit(i));
  for(let i=8;i<15;i++)set(8,size-15+i,bit(i));set(8,size-8,true);
  let index=0,up=true;for(let right=size-1;right>=1;right-=2){if(right===6)right=5;for(let row=0;row<size;row++){const y=up?size-1-row:row;for(let j=0;j<2;j++){const x=right-j;if(grid[y][x]!==null)continue;const value=index<words.length*8?(words[index>>>3]>>>(7-(index&7)))&1:0;index++;set(x,y,!!value!==((x+y)%2===0))}}up=!up}
  const canvas=document.createElement('canvas'),scale=6;canvas.width=canvas.height=(size+8)*scale;const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#000';
  grid.forEach((row,y)=>row.forEach((v,x)=>{if(v)ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale)}));return canvas;
}
function makeTeamQr(url,side){
  const link=document.createElement('a');link.href=url;link.setAttribute('aria-label','افتح طلب أولوية الفريق '+(side==='a'?'الأول':'الثاني'));
  try{const canvas=teamQrCanvas(url);canvas.setAttribute('role','img');canvas.setAttribute('aria-label','رمز الفريق');link.append(canvas)}
  catch{link.textContent='تعذر إنشاء الرمز، افتح رابط الفريق'}return link;
}

// Results remain on screen until the host chooses the next question.
scheduleResultAdvance=function(){clearTimeout(resultAdvanceTimer)};
for(const [id,team] of [['award-a','a'],['award-b','b']]){
  const action=$('#'+id).onclick;
  $('#'+id).onclick=()=>{if(state.resultType)return;state.resultTeam=team==='a'?state.teamA:state.teamB;action()};
}
const fastAwardAction=$('#fast-correct').onclick;
$('#fast-correct').onclick=()=>{if(state.resultType)return;state.resultTeam=state.fastOwner;fastAwardAction()};
renderStageResult=function(){
  const box=$('#stage-result'),panel=$('.stage-question'),kind=state.resultType;
  panel.classList.toggle('showing-result',kind==='correct'||kind==='wrong');box.replaceChildren();
  if(kind!=='correct'&&kind!=='wrong'){box.className='stage-result';box.textContent='';return}
  box.className='stage-result result-'+kind;
  if(kind==='correct'){
    const confetti=document.createElement('div');confetti.className='result-confetti';confetti.setAttribute('aria-hidden','true');
    for(let i=0;i<32;i++){const piece=document.createElement('i');piece.style.setProperty('--i',i);piece.style.left=(4+(i%8)*12)+'%';piece.style.top=(2+Math.floor(i/8)*24)+'%';confetti.append(piece)}box.append(confetti);
  }
  const icon=document.createElement('div');icon.className='result-icon';icon.textContent=kind==='correct'?'✓':'×';
  const title=document.createElement('strong');title.className='result-title';title.textContent=kind==='correct'?'إجابتك صحيحة':'إجابتك خاطئة';box.append(icon,title);
  const reward=document.createElement('div');reward.className='result-reward';
  reward.textContent=kind==='correct'?`${state.resultTeam||''} · +${fa(state.resultCash||0)} ريال · +${fa(state.resultPoints||100)} نقطة`:(state.result||'حاولوا في السؤال التالي');box.append(reward);
};
render();

// Main competition: only the host can advance to another question.
// The fast-round controls and state transitions remain unchanged.
$('#next-question').onclick=()=>{
  if(state.status!=='playing'||!state.questions.length)return;
  if((Number(state.prizeBudget)||0)>0&&budgetLeft()<=0){finishCompetition();return}
  clearTimeout(introTimer);clearTimeout(resultAdvanceTimer);stopTimer();
  if(state.questionVisible){
    const current=state.questions[state.round];
    if(current&&!state.usedQuestionIds.includes(current.id)){
      state.usedQuestionIds.push(current.id);
      if(!state.answerVisible)state.replacementPrizes.push(state.prizes[state.round]||0);
    }
    if(state.round+1<state.questions.length)state.round++;
    else if(state.replacementPrizes.length){
      const seen=new Set([...state.usedQuestionIds,...state.questions.map(q=>q.id)]);
      const pool=QUESTIONS.filter(q=>!seen.has(q.id));
      if(!pool.length){finishCompetition();return}
      state.questions.push(pool[Math.floor(Math.random()*pool.length)]);
      state.prizes.push(state.replacementPrizes.shift());state.round=state.questions.length-1;
    }else{finishCompetition();return}
  }
  state.questionVisible=true;state.answerVisible=false;state.result='';state.resultType='';
  state.resultTeam='';state.resultPoints=0;state.resultCash=0;state.remaining=state.answerTime;
  state.timerRunning=false;state.stageIntro=true;
  const introId=String(Date.now())+'-'+Math.random();state.mainIntroId=introId;
  persist();announceRound();
  introTimer=setTimeout(()=>{
    if(state.status==='playing'&&state.mainIntroId===introId&&state.stageIntro){
      state.stageIntro=false;persist();
    }
  },4500);
};
// Showing the answer is informational. Neither it nor a result advances the round.
for(const id of ['award-a','award-b','wrong-answer']){
  const action=$('#'+id).onclick;
  $('#'+id).onclick=()=>{
    if(state.status!=='playing'||!state.questionVisible||state.resultType)return;
    clearTimeout(introTimer);state.stageIntro=false;action();
  };
}

// Audio files supplied by the host. Playback is confined to the display device.
const suppliedAudio=isStage?Object.fromEntries(
  Object.entries({f:'quiz-f.mp4',t:'answer-correct-tx-v2.m4a',w:'quiz-w.mp4',z:'quiz-z.mp4'}).map(([name,src])=>{
    const audio=new Audio(src);audio.preload='auto';return [name,audio];
  })
):{};
let mainWaitKey='',fastWaitKey='',activeWaitAudio=null,oneShotAudio=null;
function stopSupplied(audio){if(audio){audio.pause();try{audio.currentTime=0}catch{}}}
function playSupplied(name){
  const audio=suppliedAudio[name];if(!audio||!stageAudioUnlocked)return;
  stopStageTones();
  stopSupplied(oneShotAudio);oneShotAudio=audio;
  try{audio.currentTime=0;audio.play().catch(()=>{})}catch{}
}
const previousStageCue=playStageCue;
playStageCue=function(kind){
  if(!isStage||!stageAudioUnlocked)return;
  if(kind==='correct'){stopSupplied(activeWaitAudio);activeWaitAudio=null;playSupplied('t');return}
  if(kind==='final'){stopSupplied(activeWaitAudio);activeWaitAudio=null;playSupplied('f');return}
  if(kind==='wrong'){stopSupplied(activeWaitAudio);activeWaitAudio=null;previousStageCue(kind);return}
  if(kind==='question')return;
  previousStageCue(kind);
};
syncStageAudio=function(){
  if(!isStage)return;
  const main=stageAudioUnlocked&&state.status==='playing'&&state.questionVisible&&!state.stageIntro&&!state.resultType;
  const fast=stageAudioUnlocked&&state.status==='fast'&&state.fastQuestionVisible&&!state.resultType;
  const mainKey=main?String(state.round)+':'+String(state.mainIntroId||state.questions[state.round]?.id):'';
  const fastKey=fast?String(state.fastToken)+':'+String(state.fastIndex):'';
  if(!main&&activeWaitAudio===suppliedAudio.z){stopSupplied(activeWaitAudio);activeWaitAudio=null}
  if(!fast&&activeWaitAudio===suppliedAudio.w){stopSupplied(activeWaitAudio);activeWaitAudio=null}
  if(main&&mainKey!==mainWaitKey){
    stopSupplied(activeWaitAudio);stopSupplied(oneShotAudio);oneShotAudio=null;
    activeWaitAudio=suppliedAudio.z;try{activeWaitAudio.currentTime=0;activeWaitAudio.play().catch(()=>{})}catch{}
  }
  if(fast&&fastKey!==fastWaitKey){
    stopSupplied(activeWaitAudio);stopSupplied(oneShotAudio);oneShotAudio=null;
    activeWaitAudio=suppliedAudio.w;try{activeWaitAudio.currentTime=0;activeWaitAudio.play().catch(()=>{})}catch{}
  }
  mainWaitKey=mainKey;fastWaitKey=fastKey;
};

// Host budget and clear action grouping.
const playPanel=$('#panel-play'),heading=playPanel.querySelector('.page-heading');
const budgetBox=document.createElement('section');budgetBox.className='host-budget-banner';
budgetBox.innerHTML='<div><span>المتبقي من الميزانية</span><strong id="host-budget-left">—</strong></div><div><span>الميزانية المرصودة</span><b id="host-budget-total">—</b></div>';
heading.after(budgetBox);
const actionsBox=$('#panel-play .live-question .host-actions');
if(actionsBox){
  const buttons=['reveal-answer','award-a','award-b','wrong-answer','next-question'].map(id=>$('#'+id));
  actionsBox.classList.add('main-adjudication');
  const label=document.createElement('div');label.className='main-actions-label';label.textContent='إدارة السؤال';
  const grid=document.createElement('div');grid.className='main-actions-grid';
  grid.append(...buttons);actionsBox.replaceChildren(label,grid);
}
const hostNotice=document.createElement('div');hostNotice.className='round-alert hidden';hostNotice.setAttribute('role','status');budgetBox.after(hostNotice);
const stageNotice=document.createElement('div');stageNotice.className='stage-round-alert hidden';stageNotice.setAttribute('role','status');$('#stage-view .stage-top').after(stageNotice);
function plannedRemaining(){
  const fastLeft=state.fastUsed?(state.status==='fast'?Math.max(0,5-Number(state.fastIndex||0)):0):5;
  const mainLeft=Math.max(0,state.questions.length-Number(state.round||0)-(state.status==='fast'&&state.questionVisible?1:0));
  return mainLeft+fastLeft;
}
const renderBeforeHostChanges=render;
render=()=>{
  renderBeforeHostChanges();
  const total=Number(state.prizeBudget)||0;
  $('#host-budget-left').textContent=total?moneyText(budgetLeft()):'—';
  $('#host-budget-total').textContent=total?moneyText(total):'—';
  const remaining=plannedRemaining(),visible=total>0&&remaining>=1&&remaining<=3&&
    ((state.status==='playing'&&state.questionVisible)||(state.status==='fast'&&state.fastQuestionVisible));
  const message=visible?roundNotice(remaining):'';
  for(const el of [hostNotice,stageNotice]){el.textContent=message;el.classList.toggle('hidden',!visible)}
};
render();

// A main-round advance must carry a fresh host action across all displays.
const mergeBeforeManualFlow=mergeIncoming;
mergeIncoming=function(incoming){
  if(!incoming)return state;
  if(state.mainFlowVersion===1&&state.status==='playing'&&incoming.status==='playing'){
    if(incoming.mainFlowVersion!==1)return state;
    if(incoming.mainFlowSession===state.mainFlowSession){
      if(incoming.round>state.round&&incoming.mainAdvanceId===state.mainAdvanceId)return state;
      if(incoming.mainAdvanceSerial<state.mainAdvanceSerial)return state;
      if(incoming.mainAdvanceId===state.mainAdvanceId&&state.resultType&&!incoming.resultType)return state;
    }
  }
  return mergeBeforeManualFlow(incoming);
};
const startManualGame=$('#start-game').onclick;
$('#start-game').onclick=()=>{
  if(selected.size!==Number($('#question-count').value)){startManualGame();return}
  state.mainFlowVersion=1;state.mainFlowSession=String(Date.now())+'-'+Math.random();
  state.mainAdvanceSerial=0;state.mainAdvanceId='';startManualGame();
  if(state.status==='playing')persist();
};
const advanceManual=$('#next-question').onclick;
$('#next-question').onclick=event=>{
  if(!event?.isTrusted||state.status!=='playing')return;
  state.mainFlowVersion=1;state.mainFlowSession=state.mainFlowSession||String(Date.now());
  state.mainAdvanceSerial=(Number(state.mainAdvanceSerial)||0)+1;
  state.mainAdvanceId=String(Date.now())+'-'+Math.random();
  advanceManual();persist();
};
for(const id of ['award-a','award-b','wrong-answer']){
  const action=$('#'+id).onclick;
  $('#'+id).onclick=event=>{
    if(state.status!=='playing'||state.resultType)return;
    clearTimeout(introTimer);clearTimeout(resultAdvanceTimer);state.stageIntro=false;
    state.mainFlowVersion=1;state.mainFlowSession=state.mainFlowSession||String(Date.now());
    state.mainAdvanceSerial=Number(state.mainAdvanceSerial)||0;
    action(event);persist();
  };
}

// Fast round: first answer, host review, then a separate chance for the opponent.
const hostDevice=!isStage&&!joinTeam;
function clearFastClock(){if(fastTimerId){clearInterval(fastTimerId);fastTimerId=null}}
function fastSide(name){return name===state.teamA?'a':name===state.teamB?'b':''}
function fastHelpState(){
  state.fastHelpUsed=state.fastHelpUsed||{a:[false,false,false],b:[false,false,false]};
  state.fastRemoved=state.fastRemoved||{a:[],b:[]};
  return state.fastHelpUsed;
}
function resetFastQuestionHelp(){
  state.fastRemoved={a:[],b:[]};state.fastShownBy={a:false,b:false};
  state.fastEliminated=[];state.fastOptionsShared=false;state.fastOptionsEnabled=false;state.fastPrizeDiscount=0;
}
function beginFastAnswer(side,phase){
  clearFastClock();state.fastPhase=phase;state.fastOwner=side==='a'?state.teamA:state.teamB;
  state.fastOptionsEnabled=!!state.fastOptionsShared;
  state.fastPrizeDiscount=0;
  state.fastOpen=false;state.fastRemaining=state.fastTime;
  state.fastDeadline=Date.now()+state.fastTime*1000;state.fastQuestionVisible=true;
  state.result='';state.resultType='';state.resultTeam='';state.answerVisible=false;
  sound('priority');persist();
}
async function claimFastPriority(side){
  if(!['a','b'].includes(side)||state.status!=='fast'||!state.fastOpen||state.fastOwner){
    priorityMessage('الأولوية مغلقة أو حجزها فريق آخر');return;
  }
  if(priorityPending)return;
  priorityPending=true;priorityMessage('جارٍ طلب الأولوية…');render();
  try{
    if(!supa&&location.protocol!=='file:')await waitForSync();
    if(!state.fastOpen||state.fastOwner)throw Error('closed');
    const owner=side==='a'?state.teamA:state.teamB;
    const claimed={...state,fastOwner:owner,fastOpen:false,fastPhase:'first',fastRemaining:state.fastTime,
      fastDeadline:Date.now()+state.fastTime*1000,soundCue:{kind:'priority',id:String(Date.now())+'-'+Math.random()}};
    claimed._updatedAt=Math.max(Date.now(),(Number(state._updatedAt)||0)+1);
    let saved=claimed;
    if(supa){
      const {data,error}=await supa.from('ramadan_rooms').update({payload:claimed}).eq('room_id',room)
        .contains('payload',{fastOpen:true,fastOwner:'',fastToken:state.fastToken,
          fastIndex:state.fastIndex,fastPhase:state.fastPhase||'open'}).select('payload');
      if(error)throw Error('sync');
      if(!data?.length)throw Error('closed');
      saved=data[0].payload||claimed;
    }
    state=mergeIncoming(saved);persist({remote:false,keepTimestamp:true});
    priorityMessage('الأولوية لك');
  }catch(error){
    priorityMessage(error.message==='closed'?'الأولوية مغلقة أو حجزها فريق آخر':'تعذر الاتصال لطلب الأولوية، حاول مجددًا');
    if(supa){
      try{
        const {data}=await supa.from('ramadan_rooms').select('payload').eq('room_id',room).maybeSingle();
        if(data?.payload){state={...state,...data.payload};persist({remote:false,keepTimestamp:true})}
      }catch{}
    }
  }finally{priorityPending=false;render()}
}
priority=claimFastPriority;
const startFastOriginal=startFastRound;
$('#fast-start').onclick=()=>{
  if(startFastOriginal()===false)return;
  state.fastPhase='ready';state.fastDeadline=0;state.fastHelpUsed={a:[false,false,false],b:[false,false,false]};
  resetFastQuestionHelp();state.helpsA=3;state.helpsB=3;persist();
};
$('#fast-open').onclick=()=>{
  if(state.status!=='fast'&&$('#fast-start').onclick()===false)return;
  if(state.status!=='fast'||!['ready','',undefined].includes(state.fastPhase))return;
  clearFastClock();fastHelpState();resetFastQuestionHelp();state.fastPhase='open';
  state.fastOptionCost=Math.max(0,Number($('#option-cost').value)||0);
  state.fastOpen=true;state.fastQuestionVisible=true;state.fastOwner='';state.fastDeadline=0;
  state.fastOptionsShared=true;state.fastOptionsEnabled=true;
  state.fastRemaining=state.fastTime;state.resultType='';state.result='';state.answerVisible=false;
  persist();
};
const secondChance=document.createElement('button');secondChance.className='primary hidden';
secondChance.textContent='افتح الإجابة للفريق الخصم';secondChance.id='fast-second';
$('#fast-wrong').after(secondChance);
secondChance.onclick=()=>{
  if(state.fastPhase!=='review')return;
  beginFastAnswer(state.fastFirstSide==='a'?'b':'a','second');
};
function adjudicateFast(correct,timeout=false){
  if(state.status!=='fast'||!['first','second'].includes(state.fastPhase))return;
  const side=fastSide(state.fastOwner),first=state.fastPhase==='first';
  if(!side)return;
  clearFastClock();state.fastDeadline=0;state.fastRemaining=0;state.fastOpen=false;
  state.resultTeam=state.fastOwner;state.resultPoints=0;state.resultCash=0;state.answerVisible=true;
  if(correct){
    const prize=Math.max(0,(state.fastPrizes?.[state.fastIndex]||0)-(Number(state.fastPrizeDiscount)||0));
    if(side==='a'){state.scoreA+=150;state.cashA+=prize}else{state.scoreB+=150;state.cashB+=prize}
    state.resultType='correct';state.resultPoints=150;state.resultCash=prize;
    state.result='إجابة صحيحة';state.fastPhase='done';sound('correct');
  }else{
    const penalty=first?Math.max(0,Number($('#fast-penalty').value)||0):0;
    if(first){if(side==='a')state.scoreA=Math.max(0,state.scoreA-penalty);else state.scoreB=Math.max(0,state.scoreB-penalty)}
    state.resultType='wrong';state.resultPoints=-penalty;
    state.result=(timeout?'انتهى الوقت':'إجابة خاطئة')+(first?' · خصم '+fa(penalty)+' نقطة':'');
    if(first){state.fastFirstSide=side;state.fastPhase='review'}else state.fastPhase='done';
    sound('wrong');
  }
  persist();
}
$('#fast-correct').onclick=()=>adjudicateFast(true);
$('#fast-wrong').onclick=()=>adjudicateFast(false);
const nextFastOriginal=$('#fast-next').onclick;
$('#fast-next').onclick=()=>{
  if(state.status!=='fast'||!['done','ready'].includes(state.fastPhase))return;
  clearFastClock();state.fastPhase='ready';state.fastFirstSide='';state.fastDeadline=0;resetFastQuestionHelp();
  nextFastOriginal();persist();
};
// The clock is derived from a shared deadline. Only the host adjudicates expiry.
function fastSeconds(){return state.fastDeadline?Math.max(0,Math.ceil((state.fastDeadline-Date.now())/1000)):Number(state.fastRemaining)||0}
function fastClockPulse(){
  if(state.status!=='fast')return;
  const seconds=fastSeconds();
  if(hostDevice&&['first','second'].includes(state.fastPhase)&&state.fastDeadline&&seconds===0){adjudicateFast(false,true);return}
  if(hostDevice)hostFastClock.textContent='المؤقت · '+fa(['first','second'].includes(state.fastPhase)?seconds:durationValue(state.fastTime))+' ثانية';
  if(['first','second'].includes(state.fastPhase)){
    $('#stage-timer').textContent=fa(seconds);$('#stage-timer').classList.add('timer-live');
    if(joinTeam&&joinToken===state.fastToken){
      $('#join-timer').textContent=fa(seconds)+' ث';$('#join-timer').classList.add('timer-live');
    }
  }
}
setInterval(fastClockPulse,250);

function fastHelpAvailable(side,index){
  return state.status==='fast'&&['first','second'].includes(state.fastPhase)&&
    fastSide(state.fastOwner)===side&&fastSeconds()>0&&!fastHelpState()[side][index]&&
    true;
}
function applyFastHelp(side,index,copy){
  const used=copy.fastHelpUsed[side];used[index]=true;
  copy.helpsA=copy.fastHelpUsed.a.filter(x=>!x).length;
  copy.helpsB=copy.fastHelpUsed.b.filter(x=>!x).length;
  const q=fastQuestions[copy.fastIndex],removed=new Set(copy.fastEliminated||[]);
  const possible=q.options.map((v,i)=>i).filter(i=>q.options[i]!==q.answer&&!removed.has(i));
  if(!possible.length)return false;
  copy.fastRemoved[side].push(possible[0]);copy.fastEliminated=[...removed,possible[0]];
  copy.fastOptionsShared=true;copy.fastOptionsEnabled=true;copy.fastPrizeDiscount=0;
  return true;
}
async function useFastHelp(side,index){
  if(!fastHelpAvailable(side,index)){notify('هذه المساعدة غير متاحة الآن');return}
  fastHelpState();
  const copy=structuredClone(state);
  if(!applyFastHelp(side,index,copy))return;
  copy.fastDeadline=Date.now()+Math.max(5,Math.min(30,Number(copy.fastTime)||10))*1000;
  copy.fastRemaining=Number(copy.fastTime)||10;
  if(joinTeam&&supa){
    copy._updatedAt=Date.now();
    const {data,error}=await supa.from('ramadan_rooms').update({payload:copy}).eq('room_id',room)
      .contains('payload',{fastToken:state.fastToken,fastPhase:state.fastPhase,fastOwner:state.fastOwner,
        fastHelpUsed:{[side]:state.fastHelpUsed[side]}}).select('room_id');
    if(error||!data?.length){notify('تعذر استخدام المساعدة، حدّث الشاشة');return}
  }
  state=copy;persist(joinTeam&&supa?{remote:false,keepTimestamp:true}:undefined);
}
$('#fast-options-toggle').onclick=()=>useFastHelp(fastSide(state.fastOwner),0);
const helpLabels=['حذف إجابة ١','حذف إجابة ٢','حذف إجابة ٣'];
function makeHelpButtons(parent,sideProvider){
  const box=document.createElement('div');box.className='fast-help-buttons';
  const label=document.createElement('strong');label.textContent='وسائل المساعدة';box.append(label);
  const buttons=helpLabels.map((title,i)=>{
    const button=document.createElement('button');button.className='secondary';button.textContent=title;
    button.onclick=()=>useFastHelp(sideProvider(),i);box.append(button);return button;
  });
  parent.append(box);return {box,buttons,sideProvider};
}
const hostHelp=makeHelpButtons($('#fast-options-toggle').parentElement,()=>fastSide(state.fastOwner));
$('#fast-options-toggle').classList.add('hidden');
const joinHelp=makeHelpButtons($('#join-view'),()=>joinTeam);
$('.fast-setup .helper-note').textContent='لكل فريق ثلاث مساعدات طوال الأسئلة الخمسة. تستخدم كل مساعدة مرة واحدة.';
$('#fast-wrong').textContent='إجابة خاطئة / انتهى الوقت';
$('#fast-correct').textContent='✓ إجابة صحيحة';
$('#fast-next').textContent='السؤال التالي ←';
$('#fast-penalty').addEventListener('change',()=>{});
const cueBeforePriority=playStageCue;
playStageCue=function(kind){
  if(kind==='priority'&&isStage&&stageAudioUnlocked){
    stopSupplied(activeWaitAudio);playSupplied('w');return;
  }
  cueBeforePriority(kind);
};
const renderBeforeFastFlow=render;
render=()=>{
  if(state.status==='playing'&&state.resultType)state.stageIntro=false;
  renderBeforeFastFlow();
  const fast=state.status==='fast',phase=state.fastPhase||'ready',side=fastSide(state.fastOwner);
  if(fast){
    fastHelpState();
    $('#helps-a').textContent=fa(state.fastHelpUsed.a.filter(x=>!x).length);
    $('#helps-b').textContent=fa(state.fastHelpUsed.b.filter(x=>!x).length);
    const active=['first','second'].includes(phase);
    $('#fast-open').disabled=phase!=='ready';
    $('#fast-wrong').disabled=!active;$('#fast-correct').disabled=!active;
    $('#fast-next').disabled=!['done','ready'].includes(phase);
    secondChance.classList.toggle('hidden',phase!=='review');
    for(const [s,team] of [['a',state.teamA],['b',state.teamB]]){
      const card=$('.team-'+(s==='a'?'gold':'blue')),indicator=$('#stage-'+s+'-priority');
      card.classList.toggle('prioritized',active&&side===s);
      indicator.textContent=active&&side===s?'الدور لهذا الفريق':'';
      indicator.classList.toggle('active',active&&side===s);
    }
    if(state.fastOptionsEnabled&&state.fastQuestionVisible){
      const q=fastQuestions[state.fastIndex],removed=new Set(state.fastRemoved[side]||[]);
      const options=$('#stage-options');options.replaceChildren();
      q.options.forEach((text,i)=>{
        if(removed.has(i))return;
        const item=document.createElement('div');item.className='stage-option';
        const mark=document.createElement('em');mark.textContent=['أ','ب','ج','د'][i];item.append(mark,text);options.append(item);
      });
    }
    if(active){$('#stage-timer').textContent=fa(fastSeconds());$('#stage-timer').classList.add('timer-live')}
    $('#priority-status').textContent=phase==='review'?'بانتظار فتح الإجابة للفريق الخصم':
      phase==='second'?'الدور للفريق الخصم · '+state.fastOwner:
      phase==='done'?'اكتملت نتيجة السؤال':active?'الأولوية · '+state.fastOwner:
      phase==='open'?'الأولوية مفتوحة':'الأولوية مغلقة';
  }
  for(const control of [hostHelp,joinHelp]){
    const side=control.sideProvider(),visible=fast&&['first','second'].includes(phase)&&!!side&&fastSide(state.fastOwner)===side;
    control.box.classList.toggle('hidden',!visible);
    control.buttons.forEach((b,i)=>{b.disabled=!visible||!!state.fastHelpUsed?.[side]?.[i];b.textContent=helpLabels[i]+(state.fastHelpUsed?.[side]?.[i]?' · استُخدمت':'')});
  }
};
render();

// Serialize room writes so an older "open" or "ready" snapshot cannot
// overwrite the current priority window after the TV has already displayed it.
let roomWriteQueue=Promise.resolve(),priorityPending=false,priorityNoticeKey='';
async function waitForSync(){
  for(let i=0;i<80&&!supa;i++)await new Promise(resolve=>setTimeout(resolve,100));
  if(!supa)throw Error('sync');
}
persist=function(options={}){
  options=options||{};
  if(!options.keepTimestamp)state._updatedAt=Math.max(Date.now(),(Number(state._updatedAt)||0)+1);
  if(!['playing','finished','fast'].includes(state.status))
    state.questions=[...selected].map(id=>QUESTIONS.find(q=>q.id===id)).filter(Boolean);
  try{localStorage.setItem('ramadan_state',JSON.stringify(state))}catch{}
  bc?.postMessage(state);
  if(options.remote!==false&&(supa||location.protocol!=='file:')){
    const snapshot=structuredClone(state);
    roomWriteQueue=roomWriteQueue.then(async()=>{
      if(!supa)await waitForSync();
      // A newer local change or a server acknowledgement superseded this write.
      if(hostDevice&&snapshot._updatedAt!==state._updatedAt)return;
      const {error}=await supa.from('ramadan_rooms').upsert({room_id:room,payload:snapshot},{onConflict:'room_id'});
      if(error)throw error;
      syncStatus('المزامنة الحية متصلة · الغرفة '+room);
    }).catch(()=>syncStatus('تعذر حفظ الجولة على خدمة المزامنة'));
  }
  render();
};
const priorityStatus=document.createElement('p');priorityStatus.className='priority-feedback';
priorityStatus.setAttribute('role','status');priorityStatus.setAttribute('aria-live','polite');
$('#join-priority').after(priorityStatus);
function priorityMessage(message){
  priorityStatus.textContent=message;
  if(!joinTeam)notify(message);
}
const renderBeforePriorityFix=render;
render=()=>{
  renderBeforePriorityFix();
  if(!joinTeam)return;
  const valid=state.status==='fast'&&joinToken===state.fastToken;
  const open=valid&&state.fastOpen&&!state.fastOwner;
  const key=[state.fastToken,state.fastIndex,open].join(':');
  if(key!==priorityNoticeKey&&!priorityPending){priorityNoticeKey=key;priorityStatus.textContent=''}
  const button=$('#join-priority');
  button.disabled=!open||priorityPending;
  if(priorityPending)button.textContent='جارٍ طلب الأولوية…';
  else if(open)button.textContent='اطلب أولوية الإجابة';
};
render();

// Feedback is displayed for ten seconds on every screen.
const RESULT_DISPLAY_MS=10000;
const soundBeforeFeedback=sound;
sound=function(kind){
  if(!isStage&&['correct','wrong'].includes(kind)&&state.resultType===kind)
    state.feedbackUntil=Date.now()+RESULT_DISPLAY_MS;
  return soundBeforeFeedback(kind);
};
function feedbackActive(){return !!state.resultType&&Number(state.feedbackUntil||0)>Date.now()}
const resultBeforeReady=renderStageResult;
renderStageResult=function(){
  if(!['playing','fast'].includes(state.status)||!state.resultType||!state.feedbackUntil||feedbackActive()){
    resultBeforeReady();return;
  }
  const panel=$('.stage-question'),box=$('#stage-result');
  panel.classList.toggle('showing-result',true);
  box.className='stage-result result-ready';box.replaceChildren();
  const icon=document.createElement('div');icon.className='result-icon';icon.textContent='✦';
  const title=document.createElement('strong');title.className='result-title';title.textContent='استعدوا للسؤال القادم';
  box.append(icon,title);
};
let feedbackWake=null,feedbackWakeAt=0;
function wakeFeedback(){
  const until=feedbackActive()?Number(state.feedbackUntil):0;
  if(until===feedbackWakeAt)return;
  clearTimeout(feedbackWake);feedbackWakeAt=until;
  if(until)feedbackWake=setTimeout(()=>{feedbackWakeAt=0;render()},Math.max(1,until-Date.now()+10));
}
const nextMainBeforeFeedback=$('#next-question').onclick;
$('#next-question').onclick=event=>{if(!feedbackActive())nextMainBeforeFeedback(event)};
const secondBeforeFeedback=$('#fast-second').onclick;
$('#fast-second').onclick=()=>{if(!feedbackActive())secondBeforeFeedback()};
const nextFastBeforeFeedback=$('#fast-next').onclick;
$('#fast-next').onclick=()=>{
  if(feedbackActive())return;
  if(state.fastPhase==='review'){$('#fast-second').onclick();return}
  nextFastBeforeFeedback();
};

// Both setup and the live fast-round control use the host's configured duration.
const durationValue=value=>Math.max(5,Math.min(30,Math.round(Number(value)||10)));
const liveDuration=document.createElement('label');liveDuration.className='field';
liveDuration.innerHTML='مهلة أسرع إجابة بالثواني<input id="fast-live-time" type="number" min="5" max="30" step="1">';
$('.fast-setup .card-heading').after(liveDuration);
const hostFastClock=document.createElement('div');hostFastClock.className='host-fast-clock';
$('#priority-status').after(hostFastClock);
function setFastDuration(value){
  const seconds=durationValue(value);state.fastTime=seconds;
  $('#fast-time').value=seconds;$('#fast-live-time').value=seconds;
  if(state.status==='fast'&&['first','second'].includes(state.fastPhase)){
    state.fastDeadline=Date.now()+seconds*1000;state.fastRemaining=seconds;
  }else if(state.status==='fast')state.fastRemaining=seconds;
  persist();
}
$('#fast-time').addEventListener('change',e=>setFastDuration(e.target.value));
$('#fast-live-time').addEventListener('change',e=>setFastDuration(e.target.value));
const startGameWithDuration=$('#start-game').onclick;
$('#start-game').onclick=event=>{
  const seconds=durationValue($('#fast-time').value);
  startGameWithDuration(event);
  if(state.status==='playing'){state.fastTime=seconds;persist()}
};
const startFastWithDuration=$('#fast-start').onclick;
$('#fast-start').onclick=()=>{
  const seconds=durationValue($('#fast-live-time').value||$('#fast-time').value);
  startFastWithDuration();
  if(state.status==='fast'){state.fastTime=seconds;state.fastRemaining=seconds;persist()}
};

// The host can identify the wrong option given aloud so it stays crossed out.
const wrongChoice=document.createElement('label');wrongChoice.className='field fast-wrong-choice';
wrongChoice.innerHTML='الإجابة الخاطئة التي قالها الفريق<select id="fast-wrong-option"><option value="">اختر لشطبها (اختياري)</option></select>';
$('#fast-wrong').before(wrongChoice);
let wrongChoiceKey='';
const adjudicateBeforeElimination=adjudicateFast;
adjudicateFast=function(correct,timeout=false){
  if(!correct&&!timeout&&state.status==='fast'&&['first','second'].includes(state.fastPhase)){
    const value=$('#fast-wrong-option').value,q=fastQuestions[state.fastIndex],i=Number(value);
    if(state.fastOptionsShared&&value===''){notify('حدد الإجابة التي قالها الفريق لشطبها');return}
    if(value!==''&&q&&q.options[i]!==undefined&&q.options[i]!==q.answer){
      state.fastEliminated=[...new Set([...(state.fastEliminated||[]),i])];
    }
  }
  adjudicateBeforeElimination(correct,timeout);
};
const phoneOptions=document.createElement('div');phoneOptions.className='fast-phone-options hidden';
$('#join-view').append(phoneOptions);
const renderBeforeTiming=render;
render=()=>{
  const focused=document.activeElement,editing=focused&&['fast-time','fast-live-time'].includes(focused.id);
  const draft=editing?focused.value:null;
  renderBeforeTiming();wakeFeedback();
  if(editing)focused.value=draft;
  const waiting=feedbackActive(),fast=state.status==='fast',active=fast&&['first','second'].includes(state.fastPhase);
  $('#next-question').disabled=state.status==='playing'&&waiting;
  if(fast){
    $('#fast-second').disabled=waiting;
    $('#fast-next').disabled=waiting||!['done','ready','review'].includes(state.fastPhase);
    $('#fast-next').textContent=state.fastPhase==='review'?'افتح السؤال للخصم ←':'السؤال التالي ←';
    const seconds=active?fastSeconds():durationValue(state.fastTime);
    hostFastClock.textContent='المؤقت · '+fa(seconds)+' ثانية';
    if(active||state.fastPhase==='open'){
      $('#stage-timer').textContent=fa(seconds);$('#stage-timer').classList.add('timer-live');
    }
    if(joinTeam){
      $('#join-timer').textContent=active?fa(seconds)+' ث':state.fastPhase==='open'?fa(durationValue(state.fastTime))+' ث':'—';
      $('#join-timer').classList.toggle('timer-live',active&&joinToken===state.fastToken);
    }
    const q=fastQuestions[state.fastIndex],removed=new Set(state.fastEliminated||[]);
    const shared=!!(state.fastOptionsShared||state.fastOptionsEnabled);
    if(q&&shared&&state.fastQuestionVisible){
      const options=$('#stage-options');options.replaceChildren();
      q.options.forEach((text,i)=>{
        const item=document.createElement('div');item.className='stage-option'+(removed.has(i)?' option-eliminated':'');
        const mark=document.createElement('em');mark.textContent=['أ','ب','ج','د'][i];item.append(mark,text);options.append(item);
      });
    }
    const key=state.fastToken+':'+state.fastIndex+':'+state.fastPhase;
    const select=$('#fast-wrong-option');
    if(key!==wrongChoiceKey||select.options.length===1){
      wrongChoiceKey=key;select.replaceChildren(new Option('اختر الإجابة لشطبها',''));
      q?.options.forEach((text,i)=>{if(text!==q.answer&&!removed.has(i))select.add(new Option(text,String(i)))});
      select.add(new Option('إجابة خارج الاختيارات','external'));
    }
    wrongChoice.classList.toggle('hidden',!hostDevice||!active);
    phoneOptions.replaceChildren();phoneOptions.classList.toggle('hidden',!joinTeam||!active||fastSide(state.fastOwner)!==joinTeam||!shared);
    if(joinTeam&&active&&fastSide(state.fastOwner)===joinTeam&&shared&&q)
      q.options.forEach((text,i)=>{if(!removed.has(i)){const el=document.createElement('div');el.className='stage-option';el.textContent=text;phoneOptions.append(el)}});
  }else{
    wrongChoice.classList.add('hidden');phoneOptions.classList.add('hidden');
  }
  if(!editing){
    $('#fast-live-time').value=durationValue(state.fastTime);
    $('#fast-time').value=durationValue(state.fastTime);
  }
};
render();

// Six choices are part of every fast question.
const extraFastChoices=[
  ['معاهدة بريست ليتوفسك','معاهدة سان جيرمان'],
  ['الهيدروجين','الهيليوم'],
  ['القاهرة','المدينة المنورة'],
  ['200 عظمة','210 عظمات'],
  ['خندق الفلبين','خندق كرماديك']
];
fastQuestions.forEach((q,i)=>{q.answer=q.answer.trim();q.options=[...new Set([...q.options,...extraFastChoices[i]])].slice(0,6)});
const optionMarks=['أ','ب','ج','د','هـ','و'];
const includeField=document.createElement('label');includeField.className='include-fast-field';
includeField.textContent='تشمل الميزانية خمسة أسئلة من أسرع إجابة تلقائيًا';
$('#fast-time').closest('label').after(includeField);
$('#option-cost').closest('label').classList.add('hidden');
$('.fast-setup .helper-note').textContent='لكل فريق ثلاث وسائل حذف. تظهر الخيارات الستة من بداية السؤال.';
const fastHostOptions=document.createElement('div');fastHostOptions.className='fast-host-options';
$('#fast-question').after(fastHostOptions);

// Keep a local monotonic countdown for each shared deadline. This also avoids
// a zero display on devices whose wall clocks differ from the requesting phone.
let localFastClockKey='',localFastEnd=0;
fastSeconds=function(){
  if(!['first','second'].includes(state.fastPhase)||!state.fastDeadline)return 0;
  const key=[state.fastToken,state.fastIndex,state.fastPhase,state.fastDeadline].join(':');
  if(key!==localFastClockKey){
    const duration=durationValue(state.fastTime)*1000,delta=Number(state.fastDeadline)-Date.now();
    const remaining=delta>duration+1000||delta< -5000?duration:Math.max(0,Math.min(duration,delta));
    localFastClockKey=key;localFastEnd=performance.now()+remaining;
  }
  return Math.max(0,Math.ceil((localFastEnd-performance.now())/1000));
};
function drawFastOptions(container,q,removed,showCrossed){
  container.replaceChildren();
  q.options.forEach((text,i)=>{
    if(!showCrossed&&removed.has(i))return;
    const item=document.createElement('div');item.className='stage-option'+(removed.has(i)?' option-eliminated':'');
    const mark=document.createElement('em');mark.textContent=optionMarks[i];item.append(mark,text);container.append(item);
  });
}
const renderBeforeSix=render;
render=()=>{
  renderBeforeSix();
  const fast=state.status==='fast',q=fastQuestions[state.fastIndex],removed=new Set(state.fastEliminated||[]);
  const visible=fast&&state.fastQuestionVisible&&!!q&&!state.resultType;
  fastHostOptions.classList.toggle('hidden',!visible);
  if(visible){
    drawFastOptions(fastHostOptions,q,removed,true);
    drawFastOptions($('#stage-options'),q,removed,true);
    drawFastOptions(phoneOptions,q,removed,false);
    phoneOptions.classList.toggle('hidden',!joinTeam||joinToken!==state.fastToken);
  }
  if(fast&&['first','second'].includes(state.fastPhase)){
    const seconds=fastSeconds();
    $('#stage-timer').textContent=fa(seconds);$('#stage-timer').classList.add('timer-live');
    hostFastClock.textContent='المؤقت · '+fa(seconds)+' ثانية';
    if(joinTeam&&joinToken===state.fastToken){
      $('#join-timer').textContent=fa(seconds)+' ث';$('#join-timer').classList.add('timer-live');
    }
  }
  $('#allocation-label').textContent=state.prizeBudget
    ?'توزيع كامل · '+moneyText(state.prizeBudget)+' على '+fa((state.mainQuestionCount||0)+5)+' سؤالاً'
    :'يشمل الأسئلة المختارة وخمسة أسئلة من أسرع إجابة';
};
render();

// Reallocate unearned prizes to questions that have not yet been displayed.
function allocateFuturePrizes(){
  if(!['playing','fast'].includes(state.status)||!state.prizeBudget||!state.prizeMinimum)return;
  const main=[],fast=[];let reserved=(state.replacementPrizes||[]).reduce((sum,n)=>sum+(Number(n)||0),0);
  if(state.status==='playing'){
    let start=state.round;
    if(state.questionVisible&&!state.stageIntro){
      if(!state.resultType)reserved+=Number(state.prizes[start])||0;
      start++;
    }
    for(let i=start;i<state.questions.length;i++)main.push(i);
  }else{
    const resume=state.fastResume;
    let start=resume?.round??state.round;
    if(resume?.questionVisible){
      if(!resume.resultType)reserved+=Number(state.prizes[start])||0;
      start++;
    }
    for(let i=start;i<state.questions.length;i++)main.push(i);
  }
  {
    if(!state.fastUsed){for(let i=0;i<5;i++)fast.push(i)}
    else if(state.status==='fast'){
      let start=state.fastIndex;
      if(state.fastQuestionVisible){
        if(!state.resultType)reserved+=Number(state.fastPrizes?.[start])||0;
        start++;
      }
      for(let i=start;i<5;i++)fast.push(i);
    }
  }
  const questions=[...main.map(i=>state.questions[i]),...fast.map(()=>({difficulty:'صعب'}))];
  const available=budgetLeft()-reserved;
  if(!questions.length||available<minimumAllocation(questions,state.prizeMinimum)||available%5!==0)return;
  const amounts=allocateQuestions(questions,available,state.prizeMinimum);
  main.forEach((index,i)=>state.prizes[index]=amounts[i]);
  fast.forEach((index,i)=>state.fastPrizes[index]=amounts[main.length+i]);
  persist();
}
const startWithBudget=$('#start-game').onclick;
$('#start-game').onclick=event=>{
  const session=state.mainFlowSession;startWithBudget(event);
  if(state.status==='playing'&&state.mainFlowSession!==session){state.fastCompleted=false;persist()}
};
const startFastWithPlan=$('#fast-start').onclick;
// Older saved rounds may have excluded the fast questions. Reserve their prizes
// from the unspent budget without changing awards already paid or displayed.
function ensureFastAllocation(){
  if(state.fastIncluded===true&&state.fastPrizes?.length===5)return true;
  if(state.status!=='playing'||state.fastUsed)return false;
  const start=Number(state.round)||0,main=[];
  let reserved=(state.replacementPrizes||[]).reduce((sum,n)=>sum+(Number(n)||0),0);
  let first=start;
  if(state.questionVisible){
    if(!state.resultType)reserved+=Number(state.prizes[start])||0;
    first++;
  }
  for(let i=first;i<state.questions.length;i++)main.push(i);
  const questions=[...main.map(i=>state.questions[i]),...fastQuestions.map(()=>({difficulty:'صعب'}))];
  const available=budgetLeft()-reserved,min=Number(state.prizeMinimum)||0;
  if(!state.prizeBudget||available%5!==0||available<minimumAllocation(questions,min)){
    notify('الرصيد المتبقي لا يكفي لتوزيع جوائز السريع والأسئلة المتبقية. أنشئ مسابقة جديدة بميزانية كافية.');return false;
  }
  const amounts=allocateQuestions(questions,available,min);
  main.forEach((index,i)=>state.prizes[index]=amounts[i]);
  state.fastPrizes=amounts.slice(main.length);state.fastIncluded=true;persist();return true;
}
$('#fast-start').onclick=()=>{
  if(!ensureFastAllocation())return false;
  const resume={resultType:state.resultType,resultPoints:state.resultPoints,resultCash:state.resultCash,
    resultTeam:state.resultTeam,feedbackUntil:state.feedbackUntil};
  startFastWithPlan();
  if(state.status==='fast'&&state.fastResume){Object.assign(state.fastResume,resume);persist()}
};
const nextWithBudget=$('#next-question').onclick;
$('#next-question').onclick=event=>{
  if(!event?.isTrusted||feedbackActive())return;
  if(state.status==='playing'&&!ensureFastAllocation())return;
  const last=state.status==='playing'&&state.questionVisible&&state.round===state.questions.length-1;
  if(last&&state.fastIncluded===true&&!state.fastUsed&&state.answerVisible&&!state.replacementPrizes.length){
    $('#fast-start').onclick();showPanel('fast');return;
  }
  nextWithBudget(event);
  allocateFuturePrizes();
};
const fastNextWithBudget=$('#fast-next').onclick;
$('#fast-next').onclick=()=>{
  if(feedbackActive())return;
  const resume=state.fastResume?{...state.fastResume}:null,oldIndex=state.fastIndex,token=state.fastToken;
  fastNextWithBudget();
  if(state.status==='playing'&&resume){
    state.fastCompleted=true;state.completedFastToken=token;state.resultType=resume.resultType||'';state.result=resume.result||'';
    state.resultPoints=resume.resultPoints||0;state.resultCash=resume.resultCash||0;
    state.resultTeam=resume.resultTeam||'';state.feedbackUntil=resume.feedbackUntil||0;
    persist();
  }
  if(state.fastIndex!==oldIndex||state.status==='playing')allocateFuturePrizes();
};
render();

// Each display measures the result duration from the moment it receives it.
// Device clock differences and network delay must not skip the result screen.
let displayFeedbackKey='',displayFeedbackEnd=0,displayFeedbackTimer=null,displayReadyPlayed=false;
const cueBeforeReady=playStageCue;
playStageCue=function(kind){
  if(kind!=='ready'){cueBeforeReady(kind);return}
  if(!isStage||!stageAudioUnlocked)return;
  stopSupplied(oneShotAudio);oneShotAudio=null;
  audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();
  if(audioCtx.state==='suspended')audioCtx.resume();
  [392,494,587].forEach((n,i)=>audioTone(n,.25,.035,'sine',i*.10));
};
const renderResultBeforeDisplayClock=renderStageResult;
renderStageResult=function(){
  if(!isStage){renderResultBeforeDisplayClock();return}
  const active=['playing','fast'].includes(state.status)&&['correct','wrong'].includes(state.resultType);
  if(!active){
    clearTimeout(displayFeedbackTimer);displayFeedbackKey='';displayFeedbackEnd=0;displayReadyPlayed=false;
    renderResultBeforeDisplayClock();return;
  }
  const key=[state.status,state.round,state.fastIndex,state.fastPhase,state.resultType,
    state.soundCue?.id||state.feedbackUntil||state.result].join(':');
  if(key!==displayFeedbackKey){
    clearTimeout(displayFeedbackTimer);displayFeedbackKey=key;displayReadyPlayed=false;
    displayFeedbackEnd=performance.now()+RESULT_DISPLAY_MS;
    displayFeedbackTimer=setTimeout(()=>{if(displayFeedbackKey===key)renderStageResult()},RESULT_DISPLAY_MS+10);
  }
  if(performance.now()<displayFeedbackEnd){
    if(!$('#stage-result').classList.contains('result-'+state.resultType))resultBeforeReady();
    return;
  }
  const panel=$('.stage-question'),box=$('#stage-result');
  panel.classList.add('showing-result');box.className='stage-result result-ready';box.replaceChildren();
  const icon=document.createElement('div');icon.className='result-icon';icon.textContent='✦';
  const title=document.createElement('strong');title.className='result-title';title.textContent='استعدوا للسؤال القادم';
  box.append(icon,title);
  if(!displayReadyPlayed){displayReadyPlayed=true;playStageCue('ready')}
};
render();

// Show the answer automatically on the host's controls only. This does not
// change answerVisible, which controls the separate public reveal action.
const renderBeforeHostAnswers=render;
render=()=>{
  renderBeforeHostAnswers();
  if(!hostDevice)return;
  const main=state.status==='playing'&&state.questionVisible?state.questions[state.round]:null;
  const fast=state.status==='fast'&&state.fastQuestionVisible?fastQuestions[state.fastIndex]:null;
  $('#active-answer').textContent=main?.answer||'—';
  $('#fast-answer').textContent=fast?'الإجابة الصحيحة للمضيف · '+fast.answer:'الإجابة الصحيحة للمضيف · —';
};
render();

// A single cash-only question settles any unspent budget after the planned rounds.
const finishWithoutBonus=finishCompetition;
finishCompetition=function(){
  const left=budgetLeft();
  if(state.status==='playing'&&Number(state.prizeBudget)>0&&left>0&&!state.bonusDone){
    const seen=new Set([...state.usedQuestionIds,...state.questions.map(q=>q.id)]);
    const fastTexts=new Set(fastQuestions.map(q=>q.question));
    const pool=QUESTIONS.filter(q=>!seen.has(q.id)&&!fastTexts.has(q.question));
    if(pool.length){
      clearTimeout(introTimer);clearTimeout(resultAdvanceTimer);stopTimer();
      const q=pool[Math.floor(Math.random()*pool.length)];
      state.bonusActive=true;state.bonusDone=true;state.bonusPrize=left;
      state.mainAdvanceSerial=(Number(state.mainAdvanceSerial)||0)+1;
      state.mainAdvanceId=String(Date.now())+'-bonus-'+Math.random();
      state.questions.push(q);state.prizes.push(left);state.round=state.questions.length-1;
      state.questionVisible=true;state.answerVisible=false;state.result='';state.resultType='';
      state.resultTeam='';state.resultPoints=0;state.resultCash=0;state.feedbackUntil=0;state.remaining=state.answerTime;
      state.stageIntro=true;state.timerRunning=false;
      const id=String(Date.now())+'-'+Math.random();state.mainIntroId=id;persist();
      introTimer=setTimeout(()=>{if(state.bonusActive&&state.mainIntroId===id&&state.stageIntro){state.stageIntro=false;persist()}},4500);
      return;
    }
    notify('لا توجد أسئلة غير مستخدمة في البنك للسؤال الإضافي');
  }
  state.bonusActive=false;finishWithoutBonus();
};
const nextBeforeBonus=$('#next-question').onclick;
$('#next-question').onclick=event=>{
  if(state.bonusActive){
    if(!event?.isTrusted||feedbackActive())return;
    clearTimeout(introTimer);finishCompetition();return;
  }
  if(event?.isTrusted&&!feedbackActive()&&state.status==='playing'&&state.questionVisible&&
    state.round===state.questions.length-1){
    clearTimeout(introTimer);stopTimer();state.replacementPrizes=[];
    if(state.fastUsed){finishCompetition();return}
    if(ensureFastAllocation()){$('#fast-start').onclick();showPanel('fast')}
    return;
  }
  nextBeforeBonus(event);
};
for(const [id,side] of [['award-a','a'],['award-b','b']]){
  const normal=$('#'+id).onclick;
  $('#'+id).onclick=()=>{
    if(!state.bonusActive){normal();return}
    if(state.status!=='playing'||!state.questionVisible||state.resultType)return;
    clearTimeout(introTimer);state.stageIntro=false;stopTimer();
    const cash=Number(state.bonusPrize)||0;
    if(side==='a')state.cashA+=cash;else state.cashB+=cash;
    state.resultTeam=side==='a'?state.teamA:state.teamB;
    state.resultType='correct';state.resultPoints=0;state.resultCash=cash;
    state.result='إجابة صحيحة';state.answerVisible=true;sound('correct');persist();
  };
}
const startBeforeBonus=$('#start-game').onclick;
$('#start-game').onclick=event=>{
  const session=state.mainFlowSession;startBeforeBonus(event);
  if(state.status==='playing'&&state.mainFlowSession!==session){
    state.bonusActive=false;state.bonusDone=false;state.bonusPrize=0;persist();
  }
};
const renderBeforeBonus=render;
render=()=>{
  renderBeforeBonus();
  if(!state.bonusActive||state.status!=='playing')return;
  if(!state.stageIntro){
    $('#stage-category').textContent='✦ سؤال إضافي خارج المسابقة ✦';
    $('#stage-round').textContent='سؤال إضافي خارج المسابقة';
    $('#stage-prize').innerHTML='جائزة السؤال الإضافي <b>'+moneyText(state.bonusPrize)+'</b>';
    $('.stage-question').classList.add('bonus-question');
  }
  if(state.resultType==='correct'){
    const reward=$('#stage-result .result-reward');
    if(reward)reward.textContent=state.resultTeam+' · '+moneyText(state.resultCash)+' · دون نقاط';
  }
};
const renderBonusCleanup=render;
render=()=>{if(!state.bonusActive||state.status!=='playing')$('.stage-question').classList.remove('bonus-question');renderBonusCleanup()};
render();

// Ignore delayed snapshots from earlier fast questions or earlier phases.
// Device clocks can differ, so question order takes precedence over wall time.
const mergeBeforeFastOrder=mergeIncoming;
mergeIncoming=function(incoming){
  if(incoming&&state.status==='fast'&&incoming.status==='fast'&&
    state.fastToken&&incoming.fastToken===state.fastToken){
    const order={ready:0,open:1,first:2,review:3,second:4,done:5};
    const currentIndex=Number(state.fastIndex)||0,nextIndex=Number(incoming.fastIndex)||0;
    const currentPhase=order[state.fastPhase]??0,nextPhase=order[incoming.fastPhase]??0;
    if(nextIndex<currentIndex||(nextIndex===currentIndex&&nextPhase<currentPhase))return state;
    if(nextIndex>currentIndex||(nextIndex===currentIndex&&nextPhase>currentPhase)){
      return mergeBeforeFastOrder({...incoming,_updatedAt:Math.max(Number(incoming._updatedAt)||0,(Number(state._updatedAt)||0)+1)});
    }
  }
  if(incoming?.status==='fast'&&state.status==='playing'&&state.fastCompleted&&
    incoming.fastToken&&incoming.fastToken===state.completedFastToken)return state;
  return mergeBeforeFastOrder(incoming);
};

// The host may replace a ready fast question or enter one from the panel.
// Keep the five slots and share replacements with every display.
const originalFastSlots=structuredClone(fastQuestions);
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const fastEditor=document.createElement('details');fastEditor.className='fast-question-editor';
fastEditor.innerHTML='<summary>إضافة أو تبديل سؤال سريع</summary><p>يُحفظ السؤال في خانة السؤال الحالي قبل فتحه.</p><button type="button" class="secondary" id="replace-fast-question">تبديل من البنك عشوائياً</button><form id="custom-fast-form"><label>نص السؤال<input required id="custom-fast-text"></label><div class="custom-fast-options"></div><small>الخيار الأول هو الإجابة الصحيحة.</small><button class="primary" type="submit">حفظ السؤال في الخانة الحالية</button></form>';
$('#fast-open').parentElement.after(fastEditor);
for(let i=0;i<6;i++){
  const label=document.createElement('label');label.textContent=i===0?'الإجابة الصحيحة':'الخيار '+fa(i+1);
  const input=document.createElement('input');input.required=true;input.className='custom-fast-option';label.append(input);
  fastEditor.querySelector('.custom-fast-options').append(label);
}
function saveFastSlot(question){
  if(state.status!=='fast'||state.fastPhase!=='ready')return;
  state.fastOverrides={...(state.fastOverrides||{}),[state.fastIndex]:question};
  fastEditor.querySelector('form').reset();fastEditor.open=false;persist();notify('تم تحديث السؤال السريع');
}
function shuffledOptions(options){
  const result=[...options];
  for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]]}
  return result;
}
$('#replace-fast-question').onclick=()=>{
  const used=new Set([...state.questions.map(q=>q.question),...fastQuestions.map(q=>q.question)]);
  const pool=QUESTIONS.filter(q=>!used.has(q.question));
  if(!pool.length){notify('لا توجد أسئلة أخرى في البنك');return}
  const q=pool[Math.floor(Math.random()*pool.length)];
  const options=[...q.options];
  const extras=QUESTIONS.flatMap(x=>x.options);
  for(const option of extras){if(options.length>=6)break;if(!options.includes(option))options.push(option)}
  saveFastSlot({question:q.question,answer:q.answer,options:shuffledOptions(options)});
};
$('#custom-fast-form').onsubmit=event=>{
  event.preventDefault();
  const question=$('#custom-fast-text').value.trim(),options=[...document.querySelectorAll('.custom-fast-option')].map(x=>x.value.trim());
  if(!question||options.some(x=>!x)||new Set(options).size!==6){notify('أدخل سؤالاً وستة خيارات مختلفة');return}
  const answer=options[0];
  saveFastSlot({question,answer,options:shuffledOptions(options)});
};
const renderBeforeFastEditor=render;
render=()=>{
  for(let i=0;i<originalFastSlots.length;i++)fastQuestions[i]=state.fastOverrides?.[i]||originalFastSlots[i];
  fastEditor.classList.toggle('hidden',!hostDevice||state.status!=='fast'||state.fastPhase!=='ready');
  renderBeforeFastEditor();
};
const startBeforeFastEditor=$('#start-game').onclick;
$('#start-game').onclick=event=>{
  const session=state.mainFlowSession;startBeforeFastEditor(event);
  if(state.status==='playing'&&state.mainFlowSession!==session){state.fastOverrides={};persist()}
};
render();

// Each team member has a separate host field. Keep the combined value for
// existing rooms and the team display while preserving empty individual fields.
function memberFields(side){return [$('#member-'+side+'-1'),$('#member-'+side+'-2')]}
for(const side of ['a','b']){
  const key=side==='a'?'membersA':'membersB',namesKey=side==='a'?'memberNamesA':'memberNamesB';
  const fields=memberFields(side);
  const update=()=>{
    const names=fields.map(field=>field.value.trim());
    state[namesKey]=names;state[key]=names.join('، ');$('#members-'+side).value=state[key];
  };
  fields.forEach(field=>{
    field.addEventListener('input',update);
    field.addEventListener('change',()=>{update();persist()});
  });
}
const renderBeforeMemberFields=render;
render=()=>{
  renderBeforeMemberFields();
  for(const side of ['a','b']){
    const key=side==='a'?'membersA':'membersB',namesKey=side==='a'?'memberNamesA':'memberNamesB';
    const names=Array.isArray(state[namesKey])?state[namesKey]:String(state[key]||'').split(/[،,]/).map(x=>x.trim());
    memberFields(side).forEach((field,i)=>{if(document.activeElement!==field)field.value=names[i]||''});
    const display=$('#stage-'+side+'-members');
    display.replaceChildren(...finalMemberNames(names).map(name=>{
      const item=document.createElement('span');item.textContent=name;return item;
    }));
  }
};
render();

// A team can submit a choice during its own turn. Commit against the shared
// revision so a late tap or timeout cannot award the same question twice.
const teamAnswerGrid=document.createElement('div');
teamAnswerGrid.className='team-answer-grid hidden';
const teamAnswerStatus=document.createElement('p');
teamAnswerStatus.className='team-answer-status';teamAnswerStatus.setAttribute('role','status');
$('.join-card').append(teamAnswerGrid,teamAnswerStatus);
let teamAnswerPending=false,teamAnswerKey='';
function fastChoiceOutcome(snapshot,index,timeout=false){
  const copy=structuredClone(snapshot),q=fastQuestions[copy.fastIndex];
  const side=fastSide(copy.fastOwner),first=copy.fastPhase==='first';
  if(copy.status!=='fast'||!['first','second'].includes(copy.fastPhase)||!side||!q)return null;
  if(!timeout&&(!Number.isInteger(index)||!q.options[index]||(copy.fastEliminated||[]).includes(index)))return null;
  const correct=!timeout&&q.options[index]===q.answer;
  copy.fastDeadline=0;copy.fastRemaining=0;copy.fastOpen=false;
  copy.resultTeam=copy.fastOwner;copy.resultPoints=0;copy.resultCash=0;copy.answerVisible=true;
  if(correct){
    const prize=Math.max(0,(copy.fastPrizes?.[copy.fastIndex]||0)-(Number(copy.fastPrizeDiscount)||0));
    if(side==='a'){copy.scoreA+=150;copy.cashA+=prize}else{copy.scoreB+=150;copy.cashB+=prize}
    copy.resultType='correct';copy.resultPoints=150;copy.resultCash=prize;
    copy.result='إجابة صحيحة';copy.fastPhase='done';
  }else{
    if(!timeout)copy.fastEliminated=[...new Set([...(copy.fastEliminated||[]),index])];
    const penalty=first?Math.max(0,Number(copy.fastPenalty)||0):0;
    if(first){if(side==='a')copy.scoreA=Math.max(0,copy.scoreA-penalty);else copy.scoreB=Math.max(0,copy.scoreB-penalty)}
    copy.resultType='wrong';copy.resultPoints=-penalty;
    copy.result=(timeout?'انتهى الوقت':'إجابة خاطئة')+(first?' · خصم '+fa(penalty)+' نقطة':'');
    if(first){copy.fastFirstSide=side;copy.fastPhase='review'}else copy.fastPhase='done';
  }
  copy.feedbackUntil=Date.now()+RESULT_DISPLAY_MS;
  copy.soundCue={kind:copy.resultType,id:['fast-result',copy.fastToken,copy.fastIndex,snapshot.fastPhase].join(':')};
  copy._updatedAt=Math.max(Date.now(),(Number(snapshot._updatedAt)||0)+1);
  return copy;
}
async function submitFastChoice(index,timeout=false){
  if(teamAnswerPending||state.status!=='fast'||!['first','second'].includes(state.fastPhase))return false;
  const side=fastSide(state.fastOwner);
  if(timeout?!hostDevice:(!joinTeam||joinTeam!==side||joinToken!==state.fastToken))return false;
  if(!timeout&&fastSeconds()<=0){teamAnswerStatus.textContent='انتهى الوقت';return false}
  const snapshot=structuredClone(state),outcome=fastChoiceOutcome(snapshot,index,timeout);
  if(!outcome)return false;
  teamAnswerPending=true;teamAnswerStatus.textContent=timeout?'':'جارٍ اعتماد الإجابة…';
  try{
    if(!supa&&location.protocol!=='file:')await waitForSync();
    let saved=outcome;
    if(supa){
      const match={status:'fast',fastToken:snapshot.fastToken,fastIndex:snapshot.fastIndex,
        fastPhase:snapshot.fastPhase,fastOwner:snapshot.fastOwner,fastDeadline:snapshot.fastDeadline};
      if(snapshot._updatedAt!=null)match._updatedAt=snapshot._updatedAt;
      const {data,error}=await supa.from('ramadan_rooms').update({payload:outcome})
        .eq('room_id',room).contains('payload',match).select('payload');
      if(error||!data?.length)throw Error('stale');
      saved=data[0].payload||outcome;
    }
    receiveState(saved);
    persist({remote:false,keepTimestamp:true});
    teamAnswerStatus.textContent=saved.resultType==='correct'?'تم اعتماد الإجابة الصحيحة':'تم اعتماد الإجابة الخاطئة';
    return true;
  }catch{
    teamAnswerStatus.textContent='لم تُعتمد الإجابة. قد يكون الوقت انتهى أو تغير الدور.';
    if(supa)try{
      const {data}=await supa.from('ramadan_rooms').select('payload').eq('room_id',room).maybeSingle();
      if(data?.payload)receiveState(data.payload);
    }catch{}
    return false;
  }finally{teamAnswerPending=false;render()}
}
const adjudicateBeforePhoneTimeout=adjudicateFast;
adjudicateFast=function(correct,timeout=false){
  if(timeout&&hostDevice&&supa&&location.protocol!=='file:'){void submitFastChoice(null,true);return}
  return adjudicateBeforePhoneTimeout(correct,timeout);
};
const renderBeforeTeamChoices=render;
render=()=>{
  renderBeforeTeamChoices();
  if(!joinTeam)return;
  phoneOptions.classList.add('hidden');
  const active=state.status==='fast'&&joinToken===state.fastToken&&
    ['first','second'].includes(state.fastPhase)&&fastSide(state.fastOwner)===joinTeam&&!state.resultType;
  const q=fastQuestions[state.fastIndex],removed=new Set(state.fastEliminated||[]);
  teamAnswerGrid.classList.toggle('hidden',!active||!q);
  const key=active&&q?[state.fastToken,state.fastIndex,state.fastPhase,q.question,[...removed].join(',')].join(':'):'';
  if(key!==teamAnswerKey){
    teamAnswerKey=key;teamAnswerGrid.replaceChildren();
    if(key){
      teamAnswerStatus.textContent='اختر إجابة واحدة قبل انتهاء الوقت';
      q.options.forEach((text,i)=>{
        const button=document.createElement('button');button.type='button';button.className='team-answer-choice';
        button.textContent=optionMarks[i]+' · '+text;button.disabled=removed.has(i);
        button.onclick=()=>{void submitFastChoice(i)};teamAnswerGrid.append(button);
      });
    }
  }
  for(const button of teamAnswerGrid.querySelectorAll('button'))button.disabled=teamAnswerPending||removed.has([...teamAnswerGrid.children].indexOf(button));
  if(!active&&state.resultType)teamAnswerStatus.textContent=state.resultType==='correct'?'إجابة صحيحة':'إجابة خاطئة';
};
render();


