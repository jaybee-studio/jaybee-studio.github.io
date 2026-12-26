/* Erdenet QR Menu — deterministic Mongolian/Latin conversational sales engine.
   No credentials, no network, no model calls, no personal data collection. */
export const MENU_URL='https://jaybee-studio.github.io/menu/';
export const EXAMPLE_URL='https://jaybee-restaurant.jakj8334.workers.dev/m/e1eebc18-9c8d-420d-8ac1-0b837e27da72';
const QUICK=[['Багц ба үнэ','PLANS'],['Үнэгүй демо','DEMO'],['QR хэрхэн ажиллах','QR'],['Ажилтантай ярих','HUMAN']];
const FLAGS={review:'REVIEW',free:'FREE',pro:'PRO',business:'BUSINESS',plans:'PLANS',discount:'DISCOUNT',demo:'DEMO',example:'EXAMPLE',qr:'QR',setup:'SETUP',pos:'POS',payment:'PAYMENT',edit:'EDIT',human:'HUMAN',privacy:'PRIVACY',greeting:'MENU',reset:'MENU',resume:'RESUME',cancel:'CANCEL'};
const PHRASES=[
 ['review',[/санал|хүсэлт|гомдол|буцаалт|буцааж|мөнгө буца|нөхөн|тохиролц|гэрээ|бартер|хямдруул|үнэ тохир|алдаа|асуудал|ажиллахгүй|болохгүй|өөр санал|gomdol|sanal|huselt|refund|complaint|feedback|custom|negotiat|bug|problem|does not work/]],
 ['human',[/ажилтан|менежер|оператор|хүнтэй|хүнтэй ярих|админтай|ajiltan|manager|operator|huntei|human|support/]],
 ['privacy',[/устгах|нууцлал|хувийн мэдээлэл|privacy|delete data/]],
 ['payment',[/qpay|кьюпэй|кью пэй|төлөх|банк|карт|кассаас|bank|card|payment/]],
 ['discount',[/хямдрал|урамшуулал|50\s*%|эхний 20|hyamdral|hungulult|discount/]],
 ['example',[/жишээ|харах демо|демо.*үз|үзэх.*демо|sample|demo.*uzeh|jishee/]],
 ['demo',[/демо|demo|демо бэлтг|туршилтын цэс|үнэгүй турш|tursh|demog/]],
 ['business',[/\bbusiness\b|бизнес.*багц|бизнес багц|biznes|49900|49\s*900/]],
 ['pro',[/\bpro\b|про багц|проф|19900|19\s*900/]],
 ['free',[/үнэгүй|үнэгуи|unegui|uneguy|free|0 төгрөг|үнэ[гг]үй/]],
 ['plans',[/үнэ|үнийн|хэд вэ|хэдтэй|хэдэн төгрөг|багц|сарын|price|cost|une|uniin|hedtei|hed ve|heden|bagts|bagc|sariin|subscription/]],
 ['payment',[/төлбөр|tulbur|tolbor/]],
 ['pos',[/касс|гал тогоо|kds|\bpos\b|зөөгч|тооцоо авах|захиалга авах|кассир|kass|gal togoo|zoogch|cashier/]],
 ['edit',[/өөрчлөх|засах|шинэчлэх|зураг нэм|бараа нэм|хасах|oorchloh|zasah|shinechleh|update|edit/]],
 ['setup',[/бүртгүүлэх|бүртгэл|эхлэх|суулгах|холбох|яаж авах|яаж ашиглах|ажиллуулах|burtguul|burtgel|ehleh|sulgah|start|signup|register/]],
 ['qr',[/\bqr\b|кью ар|куар|ширээ|скан|уншуулах|яаж ажил|утаснаас|sheree|scan|unshuul|yaj ajil|how.*work/]],
 ['greeting',[/^(сайн\s*байна\s*уу|сайн уу|мэнд|сн бн уу|sain|snu|sain baina uu|hi|hello|hey)[!.?\s]*$/]],
];
export function normalize(s=''){return String(s).normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' ');}
export function classify(s){let t=normalize(s);if(!t)return 'unknown';for(const [i,rs] of PHRASES)if(rs.some(r=>r.test(t)))return i;return 'unknown'}
const PLAN_BLURB='ҮНЭГҮЙ: 10 хоол + 10 уух зүйл + 5 амттан/бусад, ширээ бүрийн QR.\nPRO: 19,900₮/сар.\nBUSINESS: 49,900₮/сар.\nЭхний 20 байгууллагад 2 сарын 50% санал (Pro 9,950₮, Business 24,950₮/сар); үлдсэн эрхийг манай баг нягтална.';
const DATA={
 MENU:['Сайн байна уу! Би Erdenet QR Menu-ийн цахим туслах. Танай ресторан, кафе эсвэл кофе шопын цэсийг QR хэлбэрээр үзүүлэх, ширээний захиалгыг хялбарчлах шийдлийн талаар асуугаарай.',QUICK],
 PLANS:[PLAN_BLURB,[['Үнэгүй багц','FREE'],['Pro','PRO'],['Business','BUSINESS'],['Демо бэлтгэх','DEMO']]],
 FREE:['Үнэгүй багцад 10 хоол, 10 уух зүйл, 5 амттан/бусад буюу нийт 25 бүтээгдэхүүн оруулж, ширээ бүрт QR код үүсгэнэ. Туршилтын цэсээ 0₮-өөр эхлүүлэх боломжтой.',[['Эхлэх','SETUP'],['Үнэгүй демо','DEMO'],['Бүх багц','PLANS']]],
 PRO:['Pro багцын зарласан үндсэн үнэ 19,900₮/сар. Эхний 20 байгууллагын 2 сарын 50% саналд багтвал 9,950₮/сар. Эрхийн үлдэгдэл, боломжуудыг багцаа сонгохын өмнө нягтална.',[['Хямдрал','DISCOUNT'],['Business','BUSINESS'],['Демо','DEMO']]],
 BUSINESS:['Business багцын зарласан үндсэн үнэ 49,900₮/сар. Эхний 20 байгууллагын 2 сарын 50% саналд багтвал 24,950₮/сар. Нэмэлт боломж болон тохиргоог багтайгаа нягтлаарай.',[['Хямдрал','DISCOUNT'],['Pro','PRO'],['Демо','DEMO']]],
 DISCOUNT:['Эхний 20 байгууллагад эхний 2 сар 50%: Pro 9,950₮/сар, Business 24,950₮/сар; 3 дахь сараас үндсэн үнэ үйлчилнэ. Одоо үлдсэн эрхийн тоог автоматаар баталгаажуулж чадахгүй.',[['Багц','PLANS'],['Демо бэлтгэх','DEMO'],['Ажилтан','HUMAN']]],
 EXAMPLE:['Жишээ QR цэсийг эндээс үзээрэй: '+EXAMPLE_URL+'\nЭнэ бол жишээ, бодит ресторан захиалга биш.',[['Манай цэсээр демо','DEMO'],['Үнэ','PLANS']]],
 QR:['Ширээ бүрийн QR кодыг зочин утсаараа уншуулж, цэсээ харна. QR кодыг тухайн ширээтэй холбож, ширээ нэмэх/хасах боломжтой. Тусдаа апп суулгах шаардлагагүй.',[['Жишээ цэс','EXAMPLE'],['Касс / захиалга','POS'],['Үнэгүй багц','FREE']]],
 SETUP:['Бүртгүүлэх болон багцын мэдээлэл: '+MENU_URL+'\nЭсвэл байгууллагын нэр, цэсийн зураг/файлаа Messenger-д илгээж өөрийн цэсээр жишээ демо хүсэж болно.',[['Демо бэлтгэх','DEMO'],['Жишээ цэс','EXAMPLE']]],
 POS:['Ширээний QR-ээр орсон захиалгыг касс, гал тогооны удирдлагын дэлгэцээр хянах боломжийг тусдаа үзүүлж болно. Танай ресторан одоо ямар касс ашигладгийг хэлбэл тохирох шийдлийг ажилтнаар нягтална.',[['QR код','QR'],['Төлбөр','PAYMENT'],['Ажилтан','HUMAN']]],
 PAYMENT:['Бэлэн мөнгө, карт, QPay, банкны шилжүүлэг зэрэг төлбөрийн төрлийг тэмдэглэх боломж бий. Бодит QPay төлбөрийн автомат баталгаажуулалт нь байгууллага бүрийн тусдаа мерчант тохиргоо шаарддаг; автоматаар идэвхтэй гэж амлахгүй.',[['Касс / захиалга','POS'],['Ажилтан','HUMAN']]],
 EDIT:['Цэсний бүтээгдэхүүн, үнэ, зураг, ангиллыг удирдлагын хэсгээс шинэчлэх боломжтой. Үнэгүй багцын тооны хязгаар үйлчилнэ.',[['Үнэгүй багц','FREE'],['Демо','DEMO']]],
 PRIVACY:['Таны Messenger-д илгээсэн мэдээлэл тухайн чатад харагдана. Нууц үг, банкны мэдээлэл, нэг удаагийн код бүү илгээгээрэй. Мэдээллээ устгуулах болон ажилтнаас лавлах бол «Ажилтантай ярих» гэж бичээрэй.',[['Ажилтан','HUMAN'],['Үндсэн цэс','MENU']]],
 HUMAN:['Та асуултаа энэ Messenger ярианд бичээрэй. Автомат туслахыг түр зогсоолоо. Ажилтан Page Inbox-оос яриаг үргэлжлүүлэх боломжтой; хариу ирэх цагийг амлахгүй. Дахин боттой ярих бол «БОТ» гэж бичнэ үү.',[['Бот руу буцах','RESUME']]],
 REVIEW:['Таны санал, хүсэлт, асуултыг авлаа. Үүнийг ажилтан нягталж байж хариулна. Автомат хариуг түр зогсоолоо.',[]],
 UNKNOWN:['Таны асуултыг авлаа. Баттай мэдээлэл шаардлагатай тул ажилтан нягталж байж хариулна. Автомат хариуг түр зогсоолоо.',[]],
};
const ALLOWED=new Set([...Object.keys(DATA),'DEMO','RESUME','CANCEL','SKIP','LEAD_DONE']);
export function initial(){return {step:'idle',topic:'MENU',paused:false};}
const cleanState=(s)=>({step:['idle','business','tables','menu'].includes(s?.step)?s.step:'idle',topic:ALLOWED.has(s?.topic)?s.topic:'MENU',paused:s?.paused===true});
function out(state,text,quick=[],intent='unknown'){return {state,text,quick:quick.map(([title,payload])=>({title,payload})),intent};}
function isResume(t){return /^(бот|bot|resume|бот руу буцах|үндсэн цэс|main menu|menu)$/i.test(t)}
function isCancel(t){return /^(болих|цуцлах|cancel|зогсоох|хэрэггүй)$/i.test(t)}
function directState(state,id){let s={...state,step:'idle',topic:id};if(['HUMAN','REVIEW','UNKNOWN'].includes(id))s.paused=true;if(id==='MENU')s.paused=false;const d=DATA[id]||DATA.UNKNOWN;return out(s,d[0],d[1],id);}
export function respond(input={},previous=initial()){
 let st=cleanState(previous), t=normalize(input.text), p=ALLOWED.has(input.payload)?input.payload:'';
 if(p==='RESUME'||isResume(t))return directState(initial(),'MENU');
 if(st.paused)return out(st,'',[],'paused');
 if(p==='CANCEL'||isCancel(t))return out(initial(),'Туршилтын хүсэлтээ болилоо. Та хүсвэл дараа дахин эхлүүлж болно.',QUICK,'cancel');
 if(p==='HUMAN'||classify(t)==='human')return directState(st,'HUMAN');
 if(p==='REVIEW'||classify(t)==='review')return directState(st,'REVIEW');
 // Each incoming attachment is acknowledged without retrieving its contents or URL.
 if(st.step==='menu'&&input.attachment===true)return out({...st,step:'idle',topic:'DEMO'},'Цэсийн файл/зураг энэ Messenger ярианд ирсэн байна. Ажилтантай ярихыг сонговол манай баг мэдээллийг нягтална. Демо бэлэн болсон эсвэл захиалга баталгаажсан гэж үзэхгүй.',[['Ажилтан','HUMAN'],['Үндсэн цэс','MENU']],'demo_attachment');
 if(st.step!=='idle'&&!p){
   if(st.step==='business'&&t&&t.length<=100&&!/^\d+$/.test(t)&&(!/[?]|хэд|яаж|болох уу|юу|байгаа юу|hed|yaj|what|how|price/.test(t))&&!/^(үнэ|багц|pro|business|үнэгүй|демо|demo|qr|qpay|ажилтан|болих|бот|цэс)$/i.test(t))return out({...st,step:'tables'},'Баярлалаа. Танай газар ойролцоогоор хэдэн ширээтэй вэ? Тоогоор бичих эсвэл «Алгасах» сонгоно уу.',[['Алгасах','SKIP'],['Болих','CANCEL']],'demo_business');
   if(st.step==='tables'&&/^\d{1,3}(\s*(ширээ|sheree))?$/.test(t)&&parseInt(t)>0)return out({...st,step:'menu'},'Одоо цэсний зураг эсвэл файлаа энэ Messenger ярианд хавсаргаарай. Нууц болон төлбөрийн мэдээлэл илгээх шаардлагагүй.',[['Алгасах','SKIP'],['Болих','CANCEL']],'demo_tables');
   if(st.step==='business'&&classify(t)==='unknown')return out(st,'Байгууллагынхаа нэрийг бичнэ үү. Хувийн мэдээлэл шаардлагагүй.',[['Болих','CANCEL'],['Ажилтан','HUMAN']],'demo_business_retry');
   if(st.step==='tables'&&classify(t)==='unknown')return out(st,'Ширээний тоог жишээ нь 12 гэж бичнэ үү. Эсвэл алгасаж болно.',[['Алгасах','SKIP'],['Болих','CANCEL']],'demo_tables_retry');
   if(st.step==='menu'&&t&&classify(t)==='unknown')return out(st,'Цэсийн зураг/файл хавсаргах эсвэл «Алгасах» сонгоно уу. Та бас ажилтантай шууд ярьж болно.',[['Алгасах','SKIP'],['Ажилтан','HUMAN']],'demo_menu');
 }
 if(p==='SKIP'&&st.step==='tables')return out({...st,step:'menu'},'Цэсний зураг эсвэл файлаа энэ чатад илгээнэ үү.',[['Алгасах','SKIP'],['Болих','CANCEL']],'demo_tables_skip');
 if(p==='SKIP'&&st.step==='menu')return out({...st,step:'idle',topic:'DEMO'},'Мэдээллээ энэ Messenger ярианд үргэлжлүүлэн бичиж болно. Ажилтнаар демо тохиргоогоо нягтлуулахыг хүсвэл доорх сонголтыг дарна уу.',[['Ажилтан','HUMAN'],['Үндсэн цэс','MENU']],'demo_done');
 let id=p||FLAGS[classify(t)]||'UNKNOWN';
 if(!p&&id==='PLANS'&&/^(хэд|үнэ|une|hed|хэд вэ|hed ve|сарын үнэ|сардаа хэд)[?!.\s]*$/.test(t)&&['PRO','BUSINESS','FREE'].includes(st.topic))id=st.topic;
 if(id==='DEMO')return out({...st,step:'business',topic:'DEMO'},'Танай цэсээр үнэгүй демо бэлтгэх боломжтой. Байгууллагынхаа нэрийг бичнэ үү. Мэдээлэл тухайн Messenger ярианд үлдэнэ; энэ нь төлбөртэй захиалга биш.',[['Болих','CANCEL'],['Ажилтан','HUMAN']],'DEMO');
 if(input.attachment===true&&id==='UNKNOWN')return out(st,'Файл/зураг ирсэн байна. Танай цэсийн демо бэлтгэх хүсэлт бол «Демо бэлтгэх», эсвэл ажилтантай ярилцах бол «Ажилтан» сонгоорой.',[['Демо бэлтгэх','DEMO'],['Ажилтан','HUMAN']],'attachment');
 const result=directState(st,id);
 if(st.step!=='idle'&&id!=='MENU'&&id!=='HUMAN'&&id!=='UNKNOWN')result.state.step=st.step;
 return result;
}
