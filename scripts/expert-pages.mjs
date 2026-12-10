export function addExpertPages(entries, {page, esc, crumbs, intro, site}) {
 const org='https://pptbranding.com/#organization';
 for(const entry of entries) {
  const url='/'+entry.slug+'/';
  const links=entry.links.map(([label,href])=>'<p><a class="mp-link" href="'+esc(href)+'">'+esc(label)+' →</a></p>').join('');
  const graph=entry.kind==='service'
   ? [{'@type':'Service','@id':site.domain+url+'#service',name:entry.topic,serviceType:entry.topic,url:site.domain+url,provider:{'@id':org},description:entry.summary}]
   : [{'@type':'Article',headline:entry.title,description:entry.summary,datePublished:'2026-12-10',dateModified:'2026-12-10',author:{'@id':org},publisher:{'@id':org},mainEntityOfPage:site.domain+url}];
  page({url,title:entry.title,description:entry.summary,date:'2026-12-10',aboutId:entry.kind==='service'?site.domain+url+'#service':org,graph,trail:[{name:entry.kind==='service'?'제작 서비스':'제작 가이드',url:entry.kind==='service'?'/services/':'/guides/'},{name:entry.title,url}],
   body:'<div class="wrap">'+crumbs([[entry.kind==='service'?'제작 서비스':'제작 가이드',entry.kind==='service'?'/services/':'/guides/'],[entry.title]])+'</div>'+intro(entry.title,entry.summary,'PPT BRANDING / '+(entry.kind==='service'?'SERVICE':'GUIDE'))+
    '<section class="mp-section"><div class="wrap mp-case-layout"><article class="mp-prose">'+(entry.keyPoint?'<p class="mp-key-point"><strong>'+esc(entry.keyPoint)+'</strong></p>':'')+entry.sections.map(s=>'<h2>'+esc(s.heading)+'</h2><p>'+esc(s.text)+'</p>'+(s.source?'<p class="mp-note">참고: <a class="mp-link" href="'+esc(s.source[1])+'">'+esc(s.source[0])+'</a></p>':'')+(s.items?'<ul>'+s.items.map(item=>'<li>'+esc(item)+'</li>').join('')+'</ul>':'')).join('')+'<p class="mp-note">작성: 피피티브랜딩 · 업데이트: 2026-12-10<br>제작 범위·견적·일정은 자료를 확인한 뒤 협의합니다.</p></article><aside class="mp-sidebar"><span class="mp-category">RELATED</span><h2>'+esc(entry.topic)+' 관련 안내</h2>'+links+'<a class="btn btn-accent" href="tel:01075100215">전화로 제작 상담</a><p><a class="mp-link" href="mailto:oknice03@gmail.com">이메일로 자료 보내기 →</a></p><a class="mp-link" href="/#contact">상담 방법 확인 →</a></aside></div></section>'});
 }
}
export function expertCards(entries,esc) {
 return '<div class="mp-guide-grid">'+entries.map(e=>'<article class="mp-guide"><a href="'+esc(e.href??'/'+e.slug+'/')+'"><span class="mp-category">'+(e.kind==='service'?'SERVICE':'GUIDE')+'</span><h3>'+esc(e.title)+'</h3><p>'+esc(e.summary)+'</p><span class="mp-card-more">자세히 보기 →</span></a></article>').join('')+'</div>';
}

export function groupedGuideCards(entries,esc) {
 const groups=[['company','회사소개서 제작'],['construction','공사지명원 제작'],['proposal','제안서 제작'],['ppt','PPT 제작'],['presentation','발표자료 디자인']];
 return '<nav class="wrap mp-guide-nav" aria-label="제작 가이드 분야">'+groups.map(([id,topic])=>'<a href="#guide-'+id+'">'+topic+' <span>'+entries.filter(e=>e.topic===topic).length+'개</span></a>').join('')+'</nav>'+groups.map(([id,topic])=>'<section class="mp-section" id="guide-'+id+'"><div class="wrap"><h2 class="mp-title">'+topic+' 가이드</h2>'+expertCards(entries.filter(e=>e.topic===topic),esc)+'</div></section>').join('');
}
