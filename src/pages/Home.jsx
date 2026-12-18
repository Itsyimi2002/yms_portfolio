import {useEffect,useRef,useState} from "react"
import {Link} from "react-router-dom"
import {projects,posts} from "../data/siteData"
import {earth,cities} from "./earth.js"
import "./journey.css"

const stages=[
  [0,"2020 – 2022","University of Nottingham Ningbo China","宁波诺丁汉大学","I started studying environmental science in Ningbo. My first research project used building energy records to explore where solar and wind power could help retrofit a campus building.","在宁波读环境科学本科时，我参与了校园建筑节能改造研究，整理建筑能耗数据，分析风能与太阳能的应用潜力。"],
  [1,"2022 – 2024","University of Nottingham","英国诺丁汉大学","I mapped more than 200 dams across the Mekong basin to study how hydropower development could affect flood risk across borders. I graduated first in my programme with first-class honours.","我用 Python、R 和 GIS 分析了湄公河流域 200 多座水坝，研究水电开发对跨境洪水风险的影响。本科以专业第一、一等荣誉学位毕业。"],
  [2,"2024 – 2026","University of Pennsylvania","宾夕法尼亚大学","While earning my master’s in Environmental Studies at Penn, I worked on solar siting for the City of Philadelphia, fleet electrification at Penn, ESG research with Wharton Impact & Sustainability Consulting, and industrial decarbonization at BASF.","在宾大攻读环境研究硕士期间，我为费城市政府做太阳能选址分析，参与宾大车队电动化规划，在沃顿影响力与可持续咨询团队开展 ESG 研究，并在巴斯夫评估工业减碳方案。"],
  [3,"2026 – NOW","RMI · Heavy Industry & Recycling","落基山研究所 · 重工业与循环团队","In Beijing, I study what makes low-carbon aluminum competitive. I compare how power contracts, renewable electricity and carbon prices change production costs across regions.","现在我在北京的落基山研究所（RMI）从事工业脱碳研究，分析不同地区的电力采购方式、可再生能源和碳价如何影响低碳铝的生产成本与市场竞争力。"]
]
const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>x*x*(3-2*x)
const bilingual=(en,cn,zh)=>zh?cn:en
export function useLanguage(){
  const [zh,set]=useState(()=>new URLSearchParams(location.search).get('lang')==='zh'||(!location.search&&localStorage.getItem('ys-language')==='zh'))
  useEffect(()=>{document.documentElement.lang=zh?'zh-CN':'en';return()=>{document.documentElement.lang='en'}},[zh])
  return [zh,v=>{set(v);localStorage.setItem('ys-language',v?'zh':'en');const url=new URL(location.href);url.searchParams.set('lang',v?'zh':'en');history.replaceState(history.state,'',url)}]
}
export function Header({zh,toggle,about=false}){
  function returnHome(){
    if(!about)window.dispatchEvent(new Event("ys-home"))
    window.scrollTo({top:0,behavior:"instant"})
  }
  return <header className="ys-nav">
    <Link className="ys-logo" to="/" onClick={returnHome}>Yimi Shao</Link>
    <nav><Link to="/" onClick={returnHome} aria-current={!about?'page':undefined}>{zh?'首页':'Home'}</Link>
      <Link to="/projects">{zh?'项目':'Work'}</Link><Link to="/blog">{zh?'文章':'Blog'}</Link>
      <Link to="/about" aria-current={about?'page':undefined}>{zh?'关于':'About'}</Link>
      <a href="https://www.linkedin.com/in/yimi-shao/">{zh?'联系':'Contact'}</a></nav>
    <div className="ys-lang"><button aria-pressed={!zh} onClick={()=>toggle(false)}>EN</button> / <button aria-pressed={zh} onClick={()=>toggle(true)}>中文</button></div>
  </header>
}
function useJourney(root,setIndex){
  useEffect(()=>{
    const host=root.current,stage=host.querySelector('.ys-stage'),globe=host.querySelector('.ys-planet'),intro=host.querySelector('.ys-intro'),story=host.querySelector('.ys-story')
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    let flight=null,progress=-1,previousTime=0,frame=0,previous=-1,visible=true
    const stops=[95,...cities.map(([lon])=>lon)]
    const smooth=x=>{const u=clamp(x);return u*u*u*(10+u*(-15+6*u))}
    const request=()=>{if(!frame&&visible)frame=requestAnimationFrame(render)}
    const map=earth(...globe.querySelectorAll('canvas'),request)
    function render(now){
      frame=0
      const rect=host.getBoundingClientRect(),h=stage.clientHeight,w=stage.clientWidth
      const target=clamp(-rect.top/(rect.height-h))*stages.length
      // A single wheel flick should still allow enough frames for the flight.
      const dt=Math.min(50,Math.max(1,now-previousTime))
      previousTime=now
      const goal=Math.round(target)
      if(progress<0||motion.matches||rect.bottom<h-2){
        progress=goal
        flight=null
      }
      if(!flight&&goal!==progress)flight={start:progress,end:goal,time:0}
      if(flight){
        // Coalesce rapid scrolls before turning, without replaying skipped stops.
        if(flight.time<.22 && goal!==flight.start && flight.start>0 && goal>0)flight.end=goal
        const direction=goal===flight.start?-1:1
        flight.time+=direction*dt/(flight.start===0||flight.end===0?1300:1950)
        if(flight.time>=1||flight.time<=0){
          progress=flight.time>=1?flight.end:flight.start
          flight=null
        }
        if(flight||progress!==goal)request()
      }
      const from=flight?.start??progress,to=flight?.end??progress,f=flight?.time??0
      const p=from+(to-from)*f
      const closeUp=from===0?smooth((f-.36)/.64):to===0?smooth((.64-f)/.64):1-smooth(Math.min(f,1-f)/.29)
      const zoom=Math.pow(26,closeUp)
      const step=f<.5?from:to,index=step-1
      if(index!==previous){setIndex(index);previous=index}
      const mobile=w<760&&h>=520,compact=h<520
      const t=motion.matches?Math.round(clamp(p)):ease(clamp(p))
      const start=mobile?Math.min(w*.91,h*.415):Math.min(w*.54,h*.82)
      const end=compact?Math.min(h*.7,w*.4):Math.min(h*.43,w*.83)
      const size=start+(end-start)*t
      const x0=mobile?w*.5:w*.735,y0=mobile?h*.316:h*.514
      const x=x0+((compact?w*.25:w*.5)-x0)*t,y=y0+((compact?h*.52:h*.294)-y0)*t
      globe.style.cssText='width:'+size+'px;height:'+size+'px;transform:translate3d('+(x-size/2)+'px,'+(y-size/2)+'px,0)'
      const fade=motion.matches?Number(step===0):clamp(1-p*2.1)
      intro.style.opacity=fade;intro.style.visibility=fade?'visible':'hidden'
      story.style.visibility=index>=0?'visible':'hidden'
      const offset=(f<.5?f:f-1)*Math.sign(to-from)
      story.style.opacity=motion.matches?1:smooth((.5-Math.abs(offset))/.22)
      story.style.transform='translateY('+(motion.matches?0:-offset*40)+'px)'
      const city=step-1
      const turn=from===0?smooth(f/.37):to===0?smooth((f-.63)/.37):ease(clamp((f-.27)/.46))
      const delta=((stops[to]-stops[from]+900)%360)-180
      const longitude=stops[from]+delta*turn
      const latitude=city<0?40:cities[city][1]
      // Hold the viewing axis at 40° N while travelling. Reframe only on approach.
      const pan=Math.sin((latitude-40)*Math.PI/180)*smooth(closeUp/.51)
      map.draw(longitude,40,city,zoom,pan)
    }
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)request();else{cancelAnimationFrame(frame);frame=0}})
    observer.observe(host)
    function moved(){request()}
    function resetHome(){
      cancelAnimationFrame(frame)
      frame=0;flight=null;progress=0
      window.scrollTo({top:0,behavior:'instant'})
      render(performance.now())
    }
    window.addEventListener('ys-home',resetHome)
    window.addEventListener('scroll',moved,{passive:true});window.addEventListener('resize',moved)
    motion.addEventListener('change',request);request()
    return()=>{observer.disconnect();window.removeEventListener('ys-home',resetHome);cancelAnimationFrame(frame);map.dispose();window.removeEventListener('scroll',moved);window.removeEventListener('resize',moved);motion.removeEventListener('change',request)}
  },[root,setIndex])
}
export default function Home(){
  const [zh,toggle]=useLanguage(),root=useRef(null),[index,setIndex]=useState(-1)
  const t=(a,b)=>bilingual(a,b,zh)
  useJourney(root,setIndex)
  const go=n=>{
    if(n===0){window.dispatchEvent(new Event("ys-home"));return}
    const el=root.current
    window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY+(el.offsetHeight-el.firstChild.offsetHeight)*n/stages.length,behavior:'instant'})
  }
  const row=stages[Math.max(0,index)],city=row[0],place=cities[city]
  return <main className="ys">
    <section ref={root} className="ys-journey" style={{'--steps':stages.length}}>
      <div className="ys-stage">
        <Header {...{zh,toggle}}/>
        <div className="ys-planet" aria-hidden="true"><canvas/><canvas/></div>
        <div className="ys-intro">
          <div className="ys-label">{t('Environment, energy & industry','环境、能源与工业')}</div>
          <h1>{t('Yimi Shao','邵轶茗')}</h1>
          <p>{t('I use maps, data and economic analysis to explore how cities and industries can respond to climate change.','我结合地图、数据与经济分析，探索城市与工业如何应对气候变化。')}</p>
          <div className="ys-links"><button onClick={()=>go(1)}>{t('Explore my journey','探索我的经历')}</button><a href="#work">{t('View my work','查看项目')}</a></div>
        </div>
        <div className="ys-story" aria-live="polite">
          <div className="ys-label">{zh?row[1].replace('NOW','至今'):row[1]}　/　{zh?place[3]+'，'+['中国','英国','美国','中国'][city]:place[2]+', '+['CN','UK','US','CN'][city]}</div>
          <h2>{row[zh?3:2]}</h2><p>{row[zh?5:4]}</p>
        </div>
        {index>=0&&<div className="ys-rail">
          <button onClick={()=>go(index)} aria-label={t('Previous','上一段')}>↑</button>
          {cities.map((c,i)=><button key={i} aria-current={city===i?'step':undefined} onClick={()=>go(i+1)}>{c[zh?3:2]}</button>)}
          <button aria-label={t('Next','下一段')} onClick={()=>index===stages.length-1?document.getElementById('work').scrollIntoView():go(index+2)}>↓</button>
        </div>}
        <div className="ys-foot"><span>{index<0?t('2020 — PRESENT','2020 — 至今'):('0'+(index+1)+' / 04')}</span><i><b style={{width:((index+1)*25)+'%'}}/></i><a href="#work">{t('Skip to projects','跳至项目')} ↓</a></div>
      </div>
    </section>
    <section id="work" className="ys-paper">
      <div className="ys-label">{t('Selected work','精选项目')}</div>
      <h2>{t('Industry, energy & maps','工业、能源与地图')}</h2>
      <div className="ys-grid">{projects.map((p,i)=><Link to={p.slug} key={p.slug}><img loading="lazy" alt="" src={p.image}/><small>{p.year}　/　{['BASF','Solar + EV','GIS','R + GIS'][i]}</small><h3>{zh?['巴斯夫工业脱碳案例分析','太阳能电动车充电站选址','环境正义空间分析','洪水淹没预测模型'][i]:p.title}</h3></Link>)}</div>
      <div className="ys-label">{t('Writing','文章')}</div>
      <h2>{t('Field notes','研究随笔')}</h2>
      {posts.map((p,i)=><Link className="ys-note" key={p.slug} to={p.slug}><small>{p.date}</small>{zh?['增长、货运与城市边缘','GIS 如何帮助环境决策','宾大气候周札记','费城回收设施参访记'][i]:p.title}<span>↗︎</span></Link>)}
      <footer>© Yimi Shao 2026 <a href="https://www.linkedin.com/in/yimi-shao/">LinkedIn</a><button onClick={()=>go(0)}>{t('Back to top','返回顶部')} ↑</button></footer>
    </section>
  </main>
}
