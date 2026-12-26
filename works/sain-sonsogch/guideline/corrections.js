/* Native vector typography layer. Original photographs and logos are never edited. */
(function(global){
  "use strict";
  const NS="http://www.w3.org/2000/svg";
  const pageTitle={5:"Цахим орчин",6:"Лого хэрэглэх дүрэм",7:"Албан баримт",8:"Сошиал ба орчин"};
  function node(tag,attrs,parent){const el=document.createElementNS(NS,tag);Object.entries(attrs||{}).forEach(([k,v])=>el.setAttribute(k,String(v)));if(parent)parent.appendChild(el);return el;}
  function box(g,x,y,w,h,fill){return node("rect",{x,y,width:w,height:h,fill},g);}
  function txt(g,x,y,value,size,fill,opts={}){const a={x,y,fill,"font-size":size,"font-family":"Arial, Noto Sans, sans-serif","font-weight":opts.weight||400};if(opts.center)a["text-anchor"]="middle";if(opts.width){a.textLength=opts.width;a.lengthAdjust="spacingAndGlyphs";}const n=node("text",a,g);n.textContent=value;return n;}
  function lines(g,x,y,ls,size,fill,gap,opts){ls.forEach((v,i)=>txt(g,x,y+i*gap,v,size,fill,opts));}
  function rotated(g,cx,cy,angle,w,h,bg,content,size,color){let el=node("g",{transform:"translate("+cx+" "+cy+") rotate("+angle+")"},g);box(el,-w/2,-h/2,w,h,bg);txt(el,0,size*.34,content,size,color,{center:true,width:w-6});}
  function gradient(g,id,stops){let d=node("defs",{},g),gr=node("linearGradient",{id,x1:0,y1:0,x2:0,y2:1},d);stops.forEach(([offset,color])=>node("stop",{offset,"stop-color":color},gr));return "url(#"+id+")";}
  const navy="#15334c", pale="#f9fafc";
  function draw(svg,p){
    const g=node("g",{"data-page-corrections":p},svg);
    if(p===5){
      box(g,494,433,115,13,"#fafbfc");txt(g,496,442,"Сэтгэл зүйн төв",8.5,"#b93d36",{weight:700});
      box(g,433,859,284,62,pale);
      lines(g,435,875,["Бид хүнийг зөвхөн “оношлох” биш,","харин тухайн хүний дотоод нөөц","боломжийг нээн, сэтгэл зүйн дархлааг"],12.8,navy,19);
      box(g,433,921,191,57,pale);
      lines(g,435,934,["дэмжиж, амьдралын чанарыг","сайжруулахад чиглэсэн","мэргэжлийн зөвлөгөө үзүүлдэг."],12.1,navy,19);
      box(g,881,569,280,39,"#062e55");
      lines(g,884,583,["Сэтгэл зүйн үйлчилгээний өдөр тутмын ажлыг","илүү цэгцтэй удирдах орчин."],10.7,"#f4f8fb",17);
      box(g,881,615,153,17,"#062e55");txt(g,884,628,"Care · Clarity · Balance",9.3,"#e5eef5");
      box(g,880,797,280,53,"#f9fafc");
      lines(g,883,813,["Зөвхөн урьдчилан зөвшөөрөгдсөн Google","бүртгэлээр нэвтэрнэ. Шинээр бүртгүүлэх","боломжгүй."],11.2,navy,15.5);
      box(g,920,929,229,17,"#fbfcfd");txt(g,922,941,"Зөвхөн эрх бүхий хэрэглэгчийн Google бүртгэл",8.5,navy);
      box(g,642,1375,310,41,"#fbfcfd");
      lines(g,645,1391,["Сэтгэл зүйн дэмжлэг, зөвлөгөө авахыг","хүссэн үед тохиромжтой."],13.7,navy,20);
    }
    if(p===6){
      const b=gradient(g,"sain06dimension",[["0%","#061631"],["50%","#061633"],["100%","#06132d"]]);
      box(g,1482,502,39,320,b);
      box(g,1060,959,452,47,"#061831");
      lines(g,1063,977,["Үүнээс жижиг хэмжээгээр ашиглавал логоны","уншигдах чанар, танигдах байдал буурна."],16,"#cad4e7",23);
      box(g,179,982,670,20,"#26374d");
      txt(g,179,1000,"Хамгаалалтын зайд текст, дүрс болон бусад элемент байрлуулж болохгүй.",16,"#dbe5f1");
    }
    if(p===7){
      rotated(g,337,489,-4.5,184,11,"#073064","ГАНЦААРЧИЛСАН БОЛОН БҮЛГИЙН ЗӨВЛӨГӨӨ",7.7,"#f4f8fb");
      rotated(g,890,670,-6.2,169,12,"#f9f9fb","ГАНЦААРЧИЛСАН БОЛОН БҮЛГИЙН ЗӨВЛӨГӨӨ",7.3,"#163557");
      rotated(g,1338,655,-6.3,202,13,"#0b2d58","ГАНЦААРЧИЛСАН БОЛОН БҮЛГИЙН ЗӨВЛӨГӨӨ",8.1,"#f4f8fb");
      box(g,937,1165,104,12,"#fbfbfd");txt(g,989,1174,"СЭТГЭЛ ЗҮЙН ТӨВ",7.8,"#12345a",{center:true});
      box(g,930,1299,115,16,"#fafbfd");txt(g,988,1311,"Сэтгэл зүйч / Зөвлөх",10.5,"#28435d",{center:true});
    }
    if(p===8){
      const ink="#182235";
      box(g,1165,1326,355,150,"#edf2f8");
      lines(g,1170,1343,["Логоны өнгө, хэлбэр, үсгийг","өөрчлөхгүй байх."],15.4,ink,22);
      lines(g,1170,1398,["Харанхуй дэвсгэр дээр цагаан","бичвэртэй хувилбарыг ашиглах."],15.4,ink,22);
      lines(g,1170,1452,["Дижитал болон хэвлэлийн хэрэглээнд","тогтмол зай барих."],15.4,ink,22);
      // Small, perspective-aligned copy on the existing office sign.
      rotated(g,1329,938,-1.6,201,11,"#292e30","ГАНЦААРЧИЛСАН БОЛОН БҮЛГИЙН ЗӨВЛӨГӨӨ",8.2,"#f2f1ef");
      rotated(g,1329,1016,-1.3,178,12,"#292e30","Сэтгэл зүйн өсөлт, сэтгэлийн эдгэрэл.",8.8,"#f2f1ef");
    }
    return g;
  }
  function make(p,src){p=Number(p);if(!pageTitle[p])return null;const svg=node("svg",{viewBox:"0 0 1600 1600",width:1600,height:1600,role:"img","aria-label":"Сайн сонсогч — "+pageTitle[p]+" (зөв бичвэртэй)"});node("image",{href:src,x:0,y:0,width:1600,height:1600},svg);draw(svg,p);return svg;}
  global.SainGuideline={make,has:p=>Boolean(pageTitle[Number(p)]),titles:pageTitle};
})(window);
