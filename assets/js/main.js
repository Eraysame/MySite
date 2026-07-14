/**
 * Portfolio — Main Entry Point
 */

import Utils from "./utils.js";
import UX from "./ux.js";
import DarkMode from "./darkmode.js";
import Navigation from "./navigation.js";
import Hero from "./hero.js";
import Animation from "./animation.js";
import Typing from "./typing.js";
import Counters from "./counters.js";
import Skills from "./skills.js";
import Projects from "./projects.js";
import Contact from "./contact.js";

UX.preventThemeFlash();

const Portfolio = (() => {
  "use strict";

  const init = () => {
    UX.init();
    DarkMode.init();
    Navigation.init();
    Hero.init();
    Animation.init();
    Typing.init();
    Counters.init();
    Skills.init();
    Projects.init();
    Contact.init();

    console.info("[Portfolio] All phases initialized — production ready.");
  };

  Utils.ready(init);

  return { init };
})();

export default Portfolio;
