import "./App.css";
import finsweet from "./assets/finsweet.svg";
import line from "./assets/line.svg";
import right from "./assets/right.svg";
import icon from "./assets/icon.svg";
import icon1 from "./assets/icon1.svg";
import icon2 from "./assets/icon2.svg";
import icon3 from "./assets/icon3.svg";
import icon4 from "./assets/icon4.svg";
import icon5 from "./assets/icon5.svg";
import icon6 from "./assets/icon6.svg";
import featur from "./assets/feature.png";
import image from "./assets/image.png";
import image2 from "./assets/image2.png";
import image4 from "./assets/image4.png";
import image6 from "./assets/image6.png";
import kvadrat from "./assets/kvadrat.svg"
import lien from "./assets/lien.svg"
import fc from "./assets/ffc.svg"
import twit from "./assets/twit.svg"
import inst from "./assets/inst.svg"
import group from "./assets/in.svg"
import finswet from "./assets/finswet.svg"
const App = () => {
  return (
    <div>
      <header>
        <div className="container">
          <nav>
            <img src={finsweet} alt="" />
            <ul>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">Service</a>
              </li>
              <li>
                <a href="#">Company</a>
              </li>
              <li>
                <a href="#">Career</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
              <li>
                <a href="#">Contact us</a>
              </li>
            </ul>
            <button className="btn">
              Clone project <img src={line} alt="" />
            </button>
          </nav>
          <section className="section-1">
            <div className="hero">
              <div className="left">
                <span>Our Services</span>
                <br />
                <h1>
                  We Build Software <br /> Solutionthat Solve Clients <br />{" "}
                  Business Challenges
                </h1>
                <br />
                <p className="text-1">
                  Through True Rich Attended does no end it his mother since
                  favourable real <br /> had half every him case in packages
                  enquire we up ecstatic.
                </p>
                <br />
                <button>
                  Request A Quote <img src={right} alt="" />
                </button>
              </div>

              <div className="right">
                <h2>Technical support</h2>
                <h2>
                  Technical support <img src={icon} alt="" />
                </h2>
                <h2>AWS/Azure </h2>
                <h2>Consulting</h2>
                <h2>Information Technology</h2>
              </div>
            </div>
          </section>
          <section className="section-2">
            <div className="our">
              <span>Our Process</span>
              <h1>The process we are working With Our client Worldwide</h1>
              <p>
                Through True Rich Attended does no end it his mother since real
                had half every <br /> him case in packages enquire we up
                ecstatic unsatiable.
              </p>
            </div>
            <div className="big-boxs">
              <div class="steps">
                <div class="card">
                  <div class="top">
                    <img src={icon1} alt="" />
                    <span class="num">01</span>
                  </div>
                  <h3>Discover</h3>
                  <p>
                    We aim to attain the greatest <br /> satisfaction for our
                    clients and be <br /> one of the prominent.
                  </p>
                </div>

                <div class="card">
                  <div class="top">
                    <img src={icon2} alt="" />
                    <span class="num">02</span>
                  </div>
                  <h3>Designing</h3>
                  <p>
                    We aim to attain the greatest <br /> satisfaction for our
                    clients and be <br /> one of the prominent.
                  </p>
                </div>

                <div class="card">
                  <div class="top">
                    <img src={icon3} alt="" />
                    <span class="num">03</span>
                  </div>
                  <h3>Development</h3>
                  <p>
                    We aim to attain the greatest <br /> satisfaction for our
                    clients and be <br /> one of the prominent.
                  </p>
                </div>

                <div class="card">
                  <div class="top">
                    <img src={icon4} alt="" />
                    <span class="num">04</span>
                  </div>
                  <h3>Testing</h3>
                  <p>
                    We aim to attain the greatest <br /> satisfaction for our
                    clients and be <br /> one of the prominent.
                  </p>
                </div>

                <div class="card">
                  <div class="top">
                    <img src={icon5} alt="" />
                    <span class="num">05</span>
                  </div>
                  <h3>Deployment</h3>
                  <p>
                    We aim to attain the greatest <br /> satisfaction for our
                    clients and be <br /> one of the prominent.
                  </p>
                </div>

                <div class="card">
                  <div class="top">
                    <img src={icon6} alt="" />
                    <span class="num">06</span>
                  </div>
                  <h3>Maintenance</h3>
                  <p>
                    We aim to attain the greatest <br /> satisfaction for our
                    clients and be <br /> one of the prominent.
                  </p>
                </div>
              </div>
              <div className="shov-case">
                <div className="left-1">
                  <span>Technical Support</span>
                  <br />
                  <h1>
                    Best in class tech support for your <br /> company. We
                    become your tech <br /> backbone
                  </h1>
                  <br />
                  <p>
                    Through True Rich Attended does no end it his mother since
                    real had half <br /> every him case in packages enquire we
                    up ecstatic unsatiable saw his giving <br /> Remain expense
                    you position concluded. Through True Rich Attended does no{" "}
                    <br /> end it his mother since real had half every.
                  </p>
                </div>
                <div className="right">
                  <img className="featur" src={featur} alt="" />
                </div>
              </div>
              <div className="shov-case2">
                <div className="left-2">
                  <img src={image} alt="" />
                </div>
                <div className="right-2">
                  <span>Developoment</span>
                  <br />
                  <h1>
                    Bring your ideas to reality with <br /> certified team of
                    developers, <br /> working with latest technologies{" "}
                  </h1>
                  <br />
                  <p>
                    Through True Rich Attended does no end it his mother since
                    real had half <br /> every him case in packages enquire we
                    up ecstatic unsatiable saw his giving <br /> Remain expense
                    you position concluded. Through True Rich Attended does no{" "}
                    <br /> end it his mother since real had half every.
                  </p>
                </div>
              </div>
              <div className="shov-case3">
                <div className="left-3">
                  <span>AWS/Azure </span>
                  <br />
                  <h1>
                    We help you deploy, manage and <br /> secure your
                    application on <br />
                    leading web services
                  </h1>
                  <br />
                  <p>
                    Through True Rich Attended does no end it his mother since
                    real had half <br />
                    every him case in packages enquire we up ecstatic unsatiable
                    saw his giving <br /> Remain expense you position concluded.
                    Through True Rich Attended does no <br />
                    end it his mother since real had half every.
                  </p>
                </div>
                <div className="right-3">
                  <img src={image2} alt="" />
                </div>
              </div>
              <div className="shov-case4">
                <div className="left-4">
                  <img src={image4} alt="" />
                </div>
                <div className="right-4">
                  <span>Consulting</span>
                  <br />
                  <h1 className="text-h1">
                    Get advice from world class <br /> professionals{" "}
                  </h1>
                  <br />
                  <p>
                    Through True Rich Attended does no end it his mother since
                    real had half <br /> every him case in packages enquire we
                    up ecstatic unsatiable saw his giving <br /> Remain expense
                    you position concluded. Through True Rich Attended does no{" "}
                    <br /> end it his mother since real had half every.
                  </p>
                </div>
              </div>
              <div className="shov-case5">
                <div className="left-5">
                  <span>Information Technology</span>
                  <br />
                  <h1>
                    We want to get local identification <br /> in every corner
                    of the world in this <br /> era of global citizenship.
                  </h1>
                  <br />
                  <p>
                    Through True Rich Attended does no end it his mother since
                    real had half <br /> every him case in packages enquire we
                    up ecstatic unsatiable saw his giving <br /> Remain expense
                    you position concluded. Through True Rich Attended does no
                    <br /> end it his mother since real had half every.
                  </p>
                </div>
                <div className="right-5">
                  <img src={image6} alt="" />
                </div>
              </div>
              <div className="pochta">
                <div className="text">
                  <p>NEWSLETTER</p>
                  <h1>
                    Subscribe our News Letter <br /> to get Latest Updates.
                  </h1>
                </div>
                <div className="input">
                  <input
                    className="input1"
                    type="text"
                    placeholder="Paresh@Pixeto.com"
                  />
                </div>
              </div>
              <div className="footer">
                <div className="bir">
                  <h1>Let's make something special</h1>
                  
                  <h2>Let's talk! 🤙 </h2>
                  
                  <p>020 7993 2905</p>
                  
                  <p>hi@finsweet.com</p>
                  <hr />
                  <p>DLF Cybercity, Bhubaneswar, <br /> India, &52050</p>
                </div>
                <div className="ikki">
                  <h1>Home</h1>
                  <h1>Service</h1>
                  <h1>Company</h1>
                  <h1>Career</h1>
                  <h1>News</h1>
                </div>
                <div className="uch">
                  <p>Service</p>
                  <p>Technical support</p>
                  <p>Testing</p>
                  <p>Development</p>
                  <p>AWS/Azure</p>
                  <p>Consulting</p>
                  <p>Information Technology</p>
                </div>
                <div className="tor">
                  <span>Resourses</span>
                  <br />
                  <span>About Us</span>
                  <br />
                  <span>Testimonial</span>
                  <br />
                  <span>Privacy Policy</span>
                  <br />
                  <span>Terms of use</span>
                  <br />  
                  <span>Blog</span>
                </div>
              </div>
                <button className="btn-3"><img src={kvadrat} alt="" /> Contact Us <img src={lien} alt="" /></button>
            </div>
          <footer className="footer-2">
            <div className="textss">
              <img src={finswet} alt="" />
              <p>©2021 Finsweet</p>
            </div>
            <ul className="ul-1">
              <li><img src={fc} alt="" /></li>
              <li><img src={twit} alt="" /></li>
              <li><img src={inst} alt="" /></li>
              <li><img src={group} alt="" /></li>
            </ul>
          </footer>
          </section>
        </div>
      </header>
    </div>
  );
};

export default App;
