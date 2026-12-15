/*    ======================
            STICKY TABS TEST
      ======================
*/
/*    ======================
            START TABS
      ======================
*/

// ...existing code...
const btns = document.querySelectorAll(".tab-btn");
// console.log("Buttons node list:", btns);

//  get the about class
const about = document.querySelector(".about");
// console.log("about", about);

// get our articles to show/hide
const articles = document.querySelectorAll(".content");
// console.log("articles node list", articles);

// store last scroll positions per tab id
const scrollPositions = new Map();

// attach an event listener to the about class
if (about) {
  about.addEventListener("click", clickhandler, false);
}

function clickhandler(e) {
  const id = e.target.dataset.id;

  if (id) {
    // save scroll for currently visible article (if any)
    const activeArticle = document.querySelector(".content.active");
    if (activeArticle) {
      // if article itself scrolls, save its scrollTop; otherwise save window scroll
      if (activeArticle.scrollHeight > activeArticle.clientHeight) {
        scrollPositions.set(activeArticle.id, {
          type: "el",
          value: activeArticle.scrollTop,
        });
      } else {
        scrollPositions.set(activeArticle.id, {
          type: "win",
          value: window.scrollY,
        });
      }
    }

    btns.forEach(function (btn) {
      btn.classList.remove("active");
      e.target.classList.add("active");

      articles.forEach(function (article) {
        article.classList.remove("active");
      });

      const element = document.getElementById(id);
      element.classList.add("active");

      // restore scroll for the shown tab (defer to let layout settle)
      const saved = scrollPositions.get(id);
      if (saved) {
        requestAnimationFrame(() => {
          if (
            saved.type === "el" &&
            element.scrollHeight > element.clientHeight
          ) {
            element.scrollTop = saved.value;
          } else {
            // ensure element is visible at same relative position on page
            window.scrollTo({ top: saved.value, behavior: "auto" });
          }
        });
      } else {
        // NEW: when there's no saved position (first time opening this tab),
        // ensure the tab content starts at the top so its h2 is visible,
        // accounting for the sticky tab bar height.
        requestAnimationFrame(() => {
          // if the content itself scrolls, reset its internal scroll to top
          if (element.scrollHeight > element.clientHeight) {
            element.scrollTop = 0;
          }

          // find heading inside the content; fall back to element top
          const heading = element.querySelector("h2");
          const headingRect = heading ? heading.getBoundingClientRect() : null;
          const headingDocTop = headingRect
            ? window.scrollY + headingRect.top
            : element.offsetTop;

          // measure sticky tab bar height (if present)
          const btnContainer = about.querySelector(".btn-container");
          const btnHeight = btnContainer
            ? btnContainer.getBoundingClientRect().height
            : 0;

          // if you have a fixed site header, add its height here (px)
          const extraTop = 0;

          const targetTop = Math.max(0, headingDocTop - btnHeight - extraTop);

          // scroll so the h2 is visible below the sticky tabs
          window.scrollTo({ top: targetTop, behavior: "auto" });
        });
      }
    });
  }
}
/*    ======================
             END TABS
      ====================== 
*/

/*    ======================
            START FOOTER
      ======================

    The `MakeFooter` class is designed to negate the need to manually
    create a footer on each individual page. At this point in time
    you have to create the `footer` element with:

    `const footer = document.createElement("footer");
     document.body.appendChild(footer);`

     We'll add this in a method of the class, but for now it works as is..
*/
class MakeFooter {
  constructor(social, email, list, ip) {
    this.social = social;
    this.email = email;
    // this.terms = terms;
    this.ip = ip;
    this.list = list;
  }
  // createFooter() {
  //   const footer = document.createElement("footer");

  //   return document.body.appendChild(this.footer);
  // }
  render() {
    return `<div class="social">
    <ul>${this.social}</ul>
    <p>${this.email}</p>
    </div> 
    <ul>${this.list}</ul>    
    <ul>${this.ip}</ul>`;
  }
}
const social = `<li><a href="https://www.facebook.com/nuttyskitchenuk" target="_blank" >
    <img src="/images/facebook-circle.png" alt="facebook logo"  />
  </a>
  <a href="https://www.instagram.com/nuttyskitchenuk/" target="_blank" >
    <img src="/images/instagram-logo.png" alt="instagram logo"  />
  </a></li>`;

const footerEmail = `<a href="&#109;ailto&#58;nutty&#64;nuttyskitchen&#46;co&#46;uk">email: nutty&#64;nuttyskitchen&#46;co&#46;uk</a>`;
/*
    The `footerList` parameter of `MakeFooter` expects a chain of
    `<li>List items</li>` enclosed  in backticks:
    `<li><a href="#">Contact Us</a></li><li><a href="#">test link</a></li><li><a href="#">test list</a></li>`;
    the <li> element can contain anythig that a list item can normally
    take
*/

const year = new Date().getFullYear();
const footerList = `<li><a href="./contact-form.html">Contact Us</a></li><li><a href="https://www.ratufa.io/" target="_blank">ratufa.io</a></li><li><a href="https://icons8.com" target="_blank">icons by icons8</a></li><li><a href="https://www.simpleanalytics.com?utm_source=example.com&utm_content=badge" referrerpolicy="origin" target="_blank">
  <img
    src="https://simpleanalyticsbadges.com/example.com?background=48647f&text=f1f5f8&logo=ff4f64&radius=3&counter=false"
    width="105"
    height="25"
    alt="Simple Analytics"
    loading="lazy"
    referrerpolicy="no-referrer"
    crossorigin="anonymous"
  />
</a></li>`;
// const terms = `<a href="/terms.html" target="_blank">terms & privacy policy</a>`;
// const footerIp = `copyright © fishbite ${year}`;
const footerIp = `<li><a href="/terms.html" target="_blank">terms & privacy policy</a></li><li><p>copyright © fishbite ${year}</p></li>`;

const footerContent = new MakeFooter(social, footerEmail, footerList, footerIp);
const footer = document.createElement("footer");
document.body.appendChild(footer);
footer.innerHTML = footerContent.render();
/*    ======================
             END FOOTER
      ======================
*/

/* =======================
    Navigation Menu START
   =======================
*/
function toggleClass(e) {
  const bap = document.getElementById("bap");
  const menu = document.getElementById("menu");

  e.classList.toggle("x");
  menu.classList.toggle("left");
}

const navContent = {
  "": "Welcome To Nutty's", //NB: link to root:- www.nuttyskitchen.co.uk
  "recipepage.html": "Nutty's Recipes",
  "recipepage.html#sausages & bacon": "Sausage & Bacon",
  "recipepage.html#chicken": "Chicken Lickin'",
  "recipepage.html#beef": "Beef Bangin'",
  "recipepage.html#pork": "Pork Packin'",
  "recipepage.html#lamb": "Lamb Huggin'",
  "recipepage.html#fish & veg": "Fish & Veg' Bakin'",
  "recipepage.html#sauce": "Saucey Basics",
  "recipepage.html#accompaniments": "Accompaniments",
  "recipepage.html#puddings": "Puddin' Passion",
  "contact-form.html": "Contact Nutty",

  // cheesesauce: "Cheese Sauce",
  // chickenmushroompasta: "Chicken & Mushroom Pasta",
  // test: "Test",
  // "#": "Contact Info",
};

navMenu(navContent);

function navMenu(navContent) {
  // get the element to put the navigation menu into
  const wrapper = document.getElementById("nav-container");

  // var to hold the `<li></li>` elements
  let navList = ``;

  // var used to copy each `<li>` element to `navList`
  let tmp;

  // loop through the object holding `HTML` file names & menu titles
  for (let prop in navContent) {
    // note root reltive path ( href="/") used for SEO reasons
    tmp = navList.concat(
      `<li> <a href="/${prop}">${navContent[prop]}</a> </li>`,
    );

    // copy tmp to `navList`
    navList = tmp;
  }

  // object to write the `navList` to
  const menu = {
    nav: `<div id="menu" class="menu" >
            <div id="bap" class="bap" onclick="toggleClass(this)">
                <div class="bar1"></div>
                <div class="bar2"></div>
                <div class="bar3"></div>
            </div>

        <ul>${navList}</ul>

       </div>`,
  };

  // write the navigation menu to the navigation menu wrapper element
  wrapper.innerHTML = menu.nav;
  console.log("menu done");

  return wrapper;
}

/* =======================
    Navigation Menu END
   =======================
*/

/* ===============================================
    Check recipes.nuttyskitchen.co.uk IS Available
    if so, take me there!
    else if not, just load the static recipe page
   ===============================================
*/

class RecipePageRedirector {
  constructor(selector) {
    this.selector = selector;
    this.init();
  }

  checkAvailability(testImage, callback) {
    const img = new Image();
    img.onload = () => callback(true);
    img.onerror = () => callback(false);
    img.src = `${testImage}?ping=${Date.now()}`;
  }

  handleClick(event, link) {
    event.preventDefault();
    const dynamicURL = link.getAttribute("href");
    const staticURL = link.dataset.fallback;
    const testImage = link.dataset.testImage;

    this.checkAvailability(testImage, (isUp) => {
      window.location.href = isUp ? dynamicURL : staticURL;
    });
  }

  init() {
    document.querySelectorAll(this.selector).forEach((link) => {
      link.addEventListener("click", (event) => this.handleClick(event, link));
    });
  }
}

// ensure the link is actually available before adding event listener
document.addEventListener("DOMContentLoaded", function () {
  new RecipePageRedirector("a.recipe-page-link");
});

// old class before data attributes used
// class RecipePageRedirector {
//   constructor({ dynamicURL, staticURL, selector, testImage }) {
//     this.dynamicURL = dynamicURL;
//     this.staticURL = staticURL;
//     this.selector = selector;
//     this.testImage = testImage;
//     this.init();
//   }

//   checkAvailability(callback) {
//     const img = new Image();
//     img.onload = () => callback(true);
//     img.onerror = () => callback(false);
//     img.src = `${this.testImage}?ping=${Date.now()}`;
//   }

//   handleClick(event) {
//     event.preventDefault();
//     this.checkAvailability((isUp) => {
//       window.location.href = isUp ? this.dynamicURL : this.staticURL;
//     });
//   }

//   init() {
//     document.querySelectorAll(this.selector).forEach((link) => {
//       link.addEventListener("click", this.handleClick.bind(this));
//     });
//   }
// }

// // Usage
// new RecipePageRedirector({
//   dynamicURL: "https://recipes.nuttyskitchen.co.uk/recipes",
//   staticURL: "https://www.nuttyskitchen.co.uk/recipepage.html",
//   selector: "a.recipe-page-link",
//   testImage: "https://recipes.nuttyskitchen.co.uk/images/icons/blank.svg",
// });

// Note: Can't use this, no CORS allowed
// function goToRecipePage(event) {
//   event.preventDefault();

//   console.log("checking...");
//   const dynamicURL = "https://recipes.nuttyskitchen.co.uk/";
//   const staticURL = "https://www.nuttyskitchen.co.uk/recipepage.html";

//   fetch(dynamicURL, { method: "GET", mode: "cors" })
//     .then((response) => {
//       if (response.ok) {
//         console.log("OK! We have a searchable recipe page");
//         window.location.href = dynamicURL;
//       } else {
//         console.log("FAILED! Response not OK, fallback to static recipe page");
//         window.location.href = staticURL;
//       }
//     })
//     .catch((error) => {
//       console.log("FAILED! Could not reach dynamic site:", error);
//       window.location.href = staticURL;
//     });
// }

// document.addEventListener("DOMContentLoaded", () => {
//   const recipeLinks = document.querySelectorAll("a.recipe-page-link");
//   recipeLinks.forEach((link) => {
//     link.addEventListener("click", goToRecipePage);
//   });
// });

// function goToRecipePage(event) {
//   event.preventDefault();

//   console.log("checking...");
//   const dynamicURL = "https://recipes.nuttyskitchen.co.uk/";
//   const staticURL = "https://www.nuttyskitchen.co.uk/recipepage.html";

//   // Try fetching the dynamic recipe site
//   fetch(dynamicURL, { method: "HEAD", mode: "no-cors" })
//     .then(() => {
//       console.log("OK! We have a searchable recipe page");
//       // May still silently succeed even if offline, due to no-cors
//       window.location.href = dynamicURL;
//     })
//     .catch(() => {
//       console.log("FAILED! Fall back to static recipe page");
//       // If request fails, fall back to the static version
//       window.location.href = staticURL;
//     });
// }

// // Optional: Attach globally if all 'Recipe Page' links share a class or ID
// document.addEventListener("DOMContentLoaded", () => {
//   const recipeLinks = document.querySelectorAll("a.recipe-page-link");
//   recipeLinks.forEach((link) => {
//     link.addEventListener("click", goToRecipePage);
//   });
// });
