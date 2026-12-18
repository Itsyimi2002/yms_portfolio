import {Link} from 'react-router-dom'
import {Header,useLanguage} from './Home'

export default function Projects(){
  const [zh,toggle]=useLanguage()
  return <main className="ys ys-work">
    <Header zh={zh} toggle={toggle} work/>
    <section>
      <div className="ys-label">Yimi Shao</div>
      <h1>{zh?'我的项目':'My work'}</h1>
      <p>{zh?'项目整理中，稍后更新。':'New projects coming soon.'}</p>
      <Link className="ys-return" to="/">← {zh?'返回首页':'Back to home'}</Link>
    </section>
  </main>
}
