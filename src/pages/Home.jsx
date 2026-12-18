import {useEffect,useRef,useState} from "react"
import {Link} from "react-router-dom"
import {earth,cities} from "./earth.js"
import "./journey.css"

const stages=[
  [0,"2020 – 2022","University of Nottingham Ningbo China","宁波诺丁汉大学","I started my environmental science studies in Ningbo. Over two years as a research assistant, I studied hydropower development in the Mekong River Basin and used GIS to map and reconstruct archaeological sites. I also worked on a zero-carbon building retrofit project, using a campus building’s energy records to assess where solar and wind power could cut its emissions.","我在宁波开始了环境科学的学习。两年里，我作为研究助理研究湄公河流域的水电开发，并用 GIS 绘制和重建考古遗址。我还参与了一个零碳建筑改造项目，利用一栋校园建筑的能耗记录，评估太阳能和风能可以在哪些环节减少它的排放。"],
  [1,"2022 – 2024","University of Nottingham","诺丁汉大学","In Nottingham, I took the Mekong research further. Using Python, R and GIS, I mapped more than 200 dams across the basin to study how hydropower development shifts flood risk across borders. My dissertation was nominated for the British Hydrological Society’s Student Award, and I graduated first in my program with first-class honors.","在诺丁汉，我把湄公河的研究继续深入。我用 Python、R 和 GIS 绘制了流域内 200 多座水坝，研究水电开发如何改变跨境的洪水风险。我的毕业论文获得英国水文学会学生奖提名，并以专业第一、一等荣誉学位毕业。"],
  [2,"2024 – 2026","University of Pennsylvania","宾夕法尼亚大学","For my master’s in Environmental Studies, I moved to Philadelphia. At Penn, I worked on projects for very different clients: solar siting for the City of Philadelphia, fleet electrification with the Penn Sustainability Office, industrial decarbonization at BASF, and ESG portfolio research for a private equity firm. I also took courses at the Weitzman School of Design, including city planning, and learned to present complex analysis through maps and visual design.","为了攻读环境研究硕士，我来到费城。在宾大，我为不同类型的客户做项目：为费城市政府做太阳能选址，与宾大可持续发展办公室合作推进车队电动化，在巴斯夫研究工业减碳，并为一家私募股权公司做 ESG 投资组合研究。我还在韦茨曼设计学院修读了城市规划等课程，学会用地图和视觉设计呈现复杂的分析。"],
  [3,"2026 – Now","RMI · Heavy Industry & Recycling","落基山研究所 · 重工业与循环团队","After graduating, I moved back to Beijing and joined RMI’s Heavy Industry & Recycling team. I analyze hard-to-abate sectors and build scenario models to test the techno-economic feasibility of different decarbonization pathways in China, with a current focus on what makes low-carbon aluminum cost-competitive.","毕业后，我回到北京，加入落基山研究所（RMI）的重工业与循环团队。我分析难以减排的行业，搭建情景模型，检验中国不同减碳路径的技术经济可行性，目前专注于研究低碳铝如何在成本上具备竞争力。"]
]
const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>x*x*(3-2*x)
const bilingual=(en,cn,zh)=>zh?cn:en
export function useLanguage(){
  const [zh,set]=useState(()=>new URLSearchParams(location.search).get('lang')==='zh'||(!location.search&&localStorage.getItem('ys-language')==='zh'))
  useEffect(()=>{document.documentElement.lang=zh?'zh-CN':'en';return()=>{document.documentElement.lang='en'}},[zh])
  return [zh,v=>{set(v);localStorage.setItem('ys-language',v?'zh':'en');const url=new URL(location.href);url.searchParams.set('lang',v?'zh':'en');history.replaceState(history.state,'',url)}]
}
const EMAIL="itsyimishao@gmail.com",LINKEDIN="https://www.linkedin.com/in/yimi-shao/"
function Contact({zh,close}){
  const box=useRef(null)
  useEffect(()=>{
    box.current?.focus()
    const key=e=>{if(e.key==='Escape')close()}
    window.addEventListener('keydown',key)
    return()=>window.removeEventListener('keydown',key)
  },[close])
  return <div className="ys-modal" onClick={close}>
    <div ref={box} tabIndex={-1} className="ys-dialog" role="dialog" aria-modal="true" aria-label={zh?'联系我':'Contact me'} onClick={e=>e.stopPropagation()}>
      <button className="ys-close" onClick={close} aria-label={zh?'关闭':'Close'}>×</button>
      <div className="ys-label">{zh?'联系我':'Contact me'}</div>
      <a className="ys-mail" href={'mailto:'+EMAIL}>{EMAIL}</a>
      <a className="ys-out" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">→</span></a>
    </div>
  </div>
}
export function Header({zh,toggle,about=false,work=false}){
  const [contact,setContact]=useState(false)
  useEffect(()=>{const open=()=>setContact(true);window.addEventListener('ys-contact',open);return()=>window.removeEventListener('ys-contact',open)},[])
  function returnHome(){
    if(!about)window.dispatchEvent(new Event("ys-home"))
    window.scrollTo({top:0,behavior:"instant"})
  }
  return <header className="ys-nav">
    <Link className="ys-logo" to="/" onClick={returnHome}>Yimi Shao</Link>
    <nav><Link to="/" onClick={returnHome} aria-current={!about&&!work?'page':undefined}>{zh?'首页':'Home'}</Link>
      <Link to="/projects" aria-current={work?'page':undefined}>{zh?'项目':'Work'}</Link>
      <Link to="/about" aria-current={about?'page':undefined}>{zh?'关于':'About'}</Link>
      <button onClick={()=>setContact(true)}>{zh?'联系':'Contact'}</button></nav>
    <div className="ys-lang"><button aria-pressed={!zh} onClick={()=>toggle(false)}>EN</button> / <button aria-pressed={zh} onClick={()=>toggle(true)}>中文</button></div>
    {contact&&<Contact zh={zh} close={()=>setContact(false)}/>}
  </header>
}
function useJourney(root,setIndex){
  useEffect(()=>{
    const host=root.current,stage=host.querySelector('.ys-stage'),globe=host.querySelector('.ys-planet'),intro=host.querySelector('.ys-intro'),story=host.querySelector('.ys-story')
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    let flight=null,progress=-1,previousTime=0,frame=0,previous=-1,visible=true
    // Stop 0 is the intro view. Its longitude drifts while the visitor reads,
    // and every flight to or from the intro starts or ends at that drifting value.
    let spin=95
    const stops=[spin,...cities.map(([lon])=>lon)]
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
      // Slow idle rotation on the intro screen, like a live view of the planet.
      if(!flight&&progress===0&&!motion.matches&&!map.slow){
        spin=(spin+dt*.003)%360
        stops[0]=spin
        request()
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
          <div className="ys-label">{t('Energy transition · Industry · Data analysis · Visual storytelling','能源转型 · 工业 · 数据分析 · 视觉叙事')}</div>
          <h1>{t('Yimi Shao','邵轶茗')}</h1>
          <p>{t('How can energy and industry stay viable and competitive as the world decarbonizes? Working with city governments, universities, investors and global manufacturers, I answer that question with data, models and economics.','在全球减碳的进程中，能源和工业如何保持可行性和竞争力？我与城市政府、高校、投资机构和跨国制造企业合作，用数据、模型和经济分析回答这个问题。')}</p>
          <div className="ys-links"><Link className="ys-pill" to="/projects">{t('View my work','查看项目')}</Link><button className="ys-text" onClick={()=>window.dispatchEvent(new Event('ys-contact'))}>{t('Contact me','联系我')} <span aria-hidden="true">→</span></button></div>
        </div>
        <div className="ys-story" aria-live="polite">
          <div className="ys-label">{'0'+(city+1)}　{zh?place[3]+'，'+['中国','英国','美国','中国'][city]:place[2]+', '+['CN','UK','US','CN'][city]}　|　{zh?row[1].replace('Now','至今'):row[1]}</div>
          <h2>{row[zh?3:2]}</h2><p>{row[zh?5:4]}</p>
        </div>
        {index>=0&&<div className="ys-rail">
          <button onClick={()=>go(index)} aria-label={t('Previous','上一段')}>↑</button>
          {cities.map((c,i)=><button key={i} aria-current={city===i?'step':undefined} onClick={()=>go(i+1)}>{c[zh?3:2]}</button>)}
          {index===stages.length-1?<Link to="/projects" aria-label={t('View my work','查看项目')}>→</Link>:<button aria-label={t('Next','下一段')} onClick={()=>go(index+2)}>↓</button>}
        </div>}
        <div className="ys-foot"><span>{index<0?t('2020 — PRESENT','2020 — 至今'):('0'+(index+1)+' / 04')}</span><i><b style={{width:((index+1)*25)+'%'}}/></i>{index===stages.length-1?<button onClick={()=>go(0)}>{t('Back to top','返回顶部')} ↑</button>:<Link to="/projects">{t('View my work','查看项目')} →</Link>}</div>
      </div>
    </section>
  </main>
}
