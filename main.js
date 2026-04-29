
$(function () {
  /*=================================================
  ハンバーガーメニュー
  ===================================================*/
  const toggleBtn = document.querySelector(".toggle_btn");
  const header = document.querySelector("header");
  const mask = document.querySelector(".mask");
  const navLinks = document.querySelectorAll(".header__nav a");

  if (toggleBtn && header) {
    toggleBtn.addEventListener("click", () => {
      header.classList.toggle("open");
    });
  }

  if (mask && header) {
    mask.addEventListener("click", () => {
      header.classList.remove("open");
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (header) header.classList.remove("open");
    });
  });

  /*=================================================
  Collection スライドアップ
  ===================================================*/
  // const items = document.querySelectorAll(".collection__item, .style__item");

  // if (items.length > 0) {
  //   const observer = new IntersectionObserver((entries) => {
  //     entries.forEach((entry) => {
  //       if (entry.isIntersecting) {
  //         entry.target.classList.add("is-show");
  //       }
  //     });
  //   });

  //   items.forEach((item) => observer.observe(item));
  // }

  /*=================================================
  To TOP
  ===================================================*/
  const hero = document.querySelector(".hero");
  const btn = document.querySelector(".to-top");

  if (btn && hero) {
    window.addEventListener("scroll", () => {
      const heroHeight = hero.offsetHeight;

      if (window.scrollY > heroHeight) {
        btn.classList.add("is-show");
      } else {
        btn.classList.remove("is-show");
      }
    });

    btn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  /*=================================================
  商品ページ
  ===================================================*/
  document.querySelectorAll(".product__gallery").forEach((gallery) => {
    const mainImg = gallery.querySelector(".product__main-img");
    const thumbnails = gallery.querySelectorAll(".product__thumbnails img");
    const prevBtn = gallery.querySelector(".product__arrow--prev");
    const nextBtn = gallery.querySelector(".product__arrow--next");
    const slider = gallery.querySelector(".product__slider");

    if (!mainImg || !prevBtn || !nextBtn || !slider) return;

    const images = Array.from(thumbnails).map((img) => img.src);
    let current = 0;

    function slideTo(index, direction) {
      const newImg = document.createElement("img");
      newImg.src = images[index];
      newImg.className = "product__main-img";

      newImg.style.transform =
        direction === "next" ? "translateX(100%)" : "translateX(-100%)";
      newImg.style.opacity = "0";

      slider.appendChild(newImg);

      setTimeout(() => {
        newImg.style.transform = "translateX(0)";
        newImg.style.opacity = "1";

        mainImg.style.transform =
          direction === "next" ? "translateX(-100%)" : "translateX(100%)";
        mainImg.style.opacity = "0";
      }, 10);

      setTimeout(() => {
        mainImg.remove();
        newImg.classList.add("product__main-img");
      }, 500);
    }

    nextBtn.addEventListener("click", () => {
      const next = (current + 1) % images.length;
      slideTo(next, "next");
      current = next;
    });

    prevBtn.addEventListener("click", () => {
      const prev = (current - 1 + images.length) % images.length;
      slideTo(prev, "prev");
      current = prev;
    });

    thumbnails.forEach((img, index) => {
      img.addEventListener("click", () => {
        slideTo(index, index > current ? "next" : "prev");
        current = index;
      });
    });
  });

  /*=================================================
  FV(レスポンシブ)
  ===================================================*/
  if (document.querySelector(".hero__sp-slider")) {
    new Swiper(".hero__sp-slider", {
      loop: true,
      autoplay: {
        delay: 3000,
      },
      effect: "fade",
      speed: 1000,
    });
  }

  /*=================================================
  ローディング画面
  ===================================================*/
  // window.addEventListener("load", () => {
  //   const loading = document.getElementById("loading");
  //   if (!loading) return;

  //   const hero = document.querySelector(".hero");
  //   const logo = document.querySelector(".loading__inner img");

  //   setTimeout(() => {
  //     if (logo) logo.classList.add("is-hide");

  //     setTimeout(() => {
  //       loading.classList.add("is-hide");

  //       setTimeout(() => {
  //         if (hero) hero.classList.add("is-show");
  //       }, 300);
  //     }, 300);
  //   }, 1200);
  // });
});