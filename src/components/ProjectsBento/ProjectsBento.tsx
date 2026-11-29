import "./ProjectsBento.css";

import workhiveDashboard from "../../assets/img/workhive-dashboard.png";
import workhiveKanban from "../../assets/img/workhive-kanban.png";
import elhaLaser from "../../assets/img/elha-laser.png";
import pedro from "../../assets/img/1.png";
import movies from "../../assets/img/2.png";
import lighteyes from "../../assets/img/3.png";
import rrjTablet from "../../assets/img/9.png";
import arrow from "../../assets/icon/arrow-up-right.svg";

export default function ProjectsBento() {
  return (
    <section id="bentoProjects" className="bentoProjects-container">
      <h2>Projects</h2>
      <div className="projectsBento-container">
        <a
          href="https://github.com/limematheuz"
          target="_blank"
          rel="noopener noreferrer"
          className="bento-item item1"
        >
          <img
            className="small-img bento-img"
            src={workhiveDashboard}
            alt="WorkHive Dashboard"
          />
          <span className="bento-about-projects">
            <div>
              <p className="bento-project-name">
                WorkHive · Operations <img src={arrow} alt="" />
              </p>
            </div>
            <div className="bento-tech-badges">
              <div style={{ backgroundColor: "#3776ab45", color: "#58a6ff" }}>
                Python
              </div>
              <div style={{ backgroundColor: "#00968845", color: "#26c6da" }}>
                FastAPI
              </div>
              <div style={{ backgroundColor: "#00000050", color: "#ffffff" }}>
                Next.js
              </div>
              <div style={{ backgroundColor: "#37669543", color: "#0080ff" }}>
                PostgreSQL
              </div>
            </div>
          </span>
        </a>
        <a
          href="https://matflix-react.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="bento-item item2"
        >
          <img className="small-img bento-img" src={movies} alt="MatFlix" />
          <span className="bento-about-projects">
            <div className="bento-project-name">
              <p>MatFlix</p>
              <img src={arrow} alt="" />
            </div>
            <div className="bento-tech-badges">
              <div style={{ backgroundColor: "#58c4dc45", color: "#58c4dc" }}>
                React
              </div>
              <div style={{ backgroundColor: "#e9ca304e", color: "#ffd500" }}>
                JavaScript
              </div>
              <div style={{ backgroundColor: "#6b287e54", color: "#c800ff" }}>
                .Net
              </div>
              <div style={{ backgroundColor: "#00000050", color: "#cacaca" }}>
                JWT
              </div>
              <div style={{ backgroundColor: "#e20f1949", color: "#ff000d" }}>
                SQLServer
              </div>
              <div style={{ backgroundColor: "#6b287e54", color: "#c800ff" }}>
                C#
              </div>
            </div>
          </span>
        </a>
        <a
          href="https://github.com/limematheuz"
          target="_blank"
          rel="noopener noreferrer"
          className="bento-item item3"
        >
          <img
            className="small-img bento-img"
            src={workhiveKanban}
            alt="WorkHive Kanban"
          />
          <span className="bento-about-projects">
            <div className="bento-project-name">
              <p>WorkHive · Kanban</p>
              <img src={arrow} alt="" />
            </div>
            <div className="bento-tech-badges">
              <div style={{ backgroundColor: "#377dc84c", color: "#007bfe" }}>
                TypeScript
              </div>
              <div style={{ backgroundColor: "#2496ed45", color: "#4fb3ff" }}>
                Docker
              </div>
              <div style={{ backgroundColor: "#00963945", color: "#4caf50" }}>
                Nginx
              </div>
              <div style={{ backgroundColor: "#ff990045", color: "#ffb74d" }}>
                AWS EC2
              </div>
            </div>
          </span>
        </a>
        <a
          href="https://elhadepilacionlaser.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="bento-item item4"
        >
          <img
            className="big-img bento-img"
            src={elhaLaser}
            alt="Elha Laser Center"
          />
          <span className="bento-about-projects">
            <div className="bento-project-name">
              <p>Elha Laser Center</p>
              <img src={arrow} alt="" />
            </div>
            <div className="bento-tech-badges">
              <div style={{ backgroundColor: "#21759b45", color: "#4fc3f7" }}>
                WordPress
              </div>
              <div style={{ backgroundColor: "#777bb445", color: "#b39ddb" }}>
                PHP
              </div>
              <div style={{ backgroundColor: "#e9ca304e", color: "#ffd500" }}>
                JavaScript
              </div>
              <div style={{ backgroundColor: "#37669543", color: "#0080ff" }}>
                SQL
              </div>
              <div style={{ backgroundColor: "#6d00cc45", color: "#ce93d8" }}>
                Make
              </div>
            </div>
          </span>
        </a>
        <a
          href="https://pedrosremodelingnc.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="bento-item item5"
        >
          <img
            className="small-img bento-img"
            src={pedro}
            alt="Pedro's Remodeling"
          />
          <span className="bento-about-projects">
            <div className="bento-project-name">
              <p>Pedro's Remodeling</p>
              <img src={arrow} alt="" />
            </div>
            <div className="bento-tech-badges">
              <div style={{ backgroundColor: "#58c4dc45", color: "#58c4dc" }}>
                React
              </div>
              <div style={{ backgroundColor: "#e9ca304e", color: "#ffd500" }}>
                JavaScript
              </div>
              <div style={{ backgroundColor: "#ffca2845", color: "#ffd54f" }}>
                Firebase
              </div>
              <div style={{ backgroundColor: "#a259ff45", color: "#ce93d8" }}>
                Figma
              </div>
            </div>
          </span>
        </a>
        <a
          href="https://rrjremodeling.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="bento-item item6"
        >
          <img
            className="small-img bento-img"
            src={rrjTablet}
            alt="RRJ Remodeling"
          />
          <span className="bento-about-projects">
            <div className="bento-project-name">
              <p>RRJ Remodeling</p>
              <img src={arrow} alt="" />
            </div>
            <div className="bento-tech-badges">
              <div style={{ backgroundColor: "#58c4dc45", color: "#58c4dc" }}>
                React
              </div>
              <div style={{ backgroundColor: "#e9ca304e", color: "#ffd500" }}>
                JavaScript
              </div>
              <div style={{ backgroundColor: "#ffca2845", color: "#ffd54f" }}>
                Firebase
              </div>
              <div style={{ backgroundColor: "#a259ff45", color: "#ce93d8" }}>
                Figma
              </div>
            </div>
          </span>
        </a>
        <a
          href="https://light-eyes-client.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="bento-item item7"
        >
          <img
            className="big-img bento-img"
            src={lighteyes}
            alt="Light Eyes"
          />
          <span className="bento-about-projects">
            <div className="bento-project-name">
              <p>Light Eyes</p>
              <img src={arrow} alt="" />
            </div>
            <div className="bento-tech-badges">
              <div style={{ backgroundColor: "#b735374f", color: "#ff0004" }}>
                Angular
              </div>
              <div style={{ backgroundColor: "#377dc84c", color: "#007bfe" }}>
                TypeScript
              </div>
              <div style={{ backgroundColor: "#6b287e54", color: "#c800ff" }}>
                .Net
              </div>
              <div style={{ backgroundColor: "#00000050", color: "#cacaca" }}>
                JWT
              </div>
              <div style={{ backgroundColor: "#37669543", color: "#0080ff" }}>
                PostgreSQL
              </div>
              <div style={{ backgroundColor: "#6b287e54", color: "#c800ff" }}>
                C#
              </div>
            </div>
          </span>
        </a>
        <span></span>
      </div>
    </section>
  );
}
