import { Header, useLanguage } from "./Home";
import portrait from "./portrait.jpeg";
export default function About() {
  const [zh,toggle]=useLanguage();
  return (
      <div className="ys-about">
        <Header zh={zh} toggle={toggle} about/>
        <section className="ys-bio">
          <img src={portrait} alt="Yimi Shao"/>
          <div><div className="ys-label">{zh?"关于我":"About"}</div>
          <h1>{zh?"你好，我是":"Hi, I’m "}<span>{zh?"邵轶茗":"Yimi Shao"}</span></h1>
          <p>{zh?"我在北京的落基山研究所重工业与循环团队研究低碳铝的经济性。此前，我在诺丁汉大学学习环境科学，在宾夕法尼亚大学获得环境研究硕士学位。":"I work with RMI’s Heavy Industry & Recycling team in Beijing, studying the economics of low-carbon aluminum. I hold a master’s in Environmental Studies from Penn and a BSc in Environmental Sciences from Nottingham."}</p></div>
        </section>
      </div>
  )
}
