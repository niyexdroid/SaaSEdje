/*js file 2025
motion effect*/

var init = {
  iswheeled: [],

  winvh: function () {
    return {
      vertical: window.pageYOffset,
      horizontal: window.pageXOffset,
      bodyHeight: document.body.scrollTop,
    };
  },

  stopwheel: function (name) {
    this.iswheeled.push({ wheelcontainer: name });
  },

  wheelmotion: function () {
    var spotwindowposition = this.winvh();
    var saasservice = document.getElementById("saas-service");
    //var saasreviews = document.getElementById('saas-reviews');
    var saasworkrate = document.getElementById("saas-workrate");
    var saasfaqs = document.getElementById("saas-faqs");
    var saasaboutus = document.getElementById("saas-aboutus");
    var saastestimonial = document.getElementById("saas-testimonial");

    var lastObjspot = 6502;

    if (
      (saasservice &&
        spotwindowposition.vertical >= saasservice.offsetTop - 400) ||
      window.location.hash == "#team"
    ) {
      var index = this.iswheeled
        .map((db) => db.wheelcontainer)
        .indexOf("MWSaasService");
      if (index == -1) {
        var wheelObj = saasservice.getElementsByTagName("span");
        var startwheel = 0;
        var setwheel = setInterval(() => {
          if (wheelObj[startwheel]) {
            wheelObj[startwheel].classList.replace("xfadein", "xfadeout");
            wheelObj[startwheel].classList.remove("cs-margin-top-100");
          }
          startwheel += 1;
          if (startwheel >= wheelObj.length) {
            this.stopwheel("MWSaasService");
            clearInterval(setwheel);
          }
        }, 100);
      }
    }

    /*if(spotwindowposition.vertical >= (saasreviews.offsetTop - 400) || window.location.hash == '#team') {
			var index = this.iswheeled.map(db => db.wheelcontainer).indexOf('MWSaasReview');
			if(index == -1) {
				var wheelObj = saasreviews.getElementsByTagName('span');
				var startwheel = 0;
				var setwheel = setInterval(() => {
					if(wheelObj[startwheel]) {
						wheelObj[startwheel].classList.replace('xfadein','xfadeout');
						wheelObj[startwheel].classList.remove('cs-margin-top-100');
					}
					startwheel += 1;
					if(startwheel >= wheelObj.length) {
						this.stopwheel('MWSaasReview');
						clearInterval(setwheel);
					}
				},100);
			}
		}*/

    if (
      saasworkrate &&
      (spotwindowposition.vertical >= saasworkrate.offsetTop - 400 ||
        window.location.hash == "#team")
    ) {
      var index = this.iswheeled
        .map((db) => db.wheelcontainer)
        .indexOf("MWSaasWorkRate");
      if (index == -1) {
        var wheelObj = saasworkrate.getElementsByTagName("span");
        var startwheel = 0;
        var setwheel = setInterval(() => {
          if (wheelObj[startwheel]) {
            wheelObj[startwheel].classList.replace("xfadein", "xfadeout");
            wheelObj[startwheel].classList.remove("cs-margin-top-100");
          }
          startwheel += 1;
          if (startwheel >= wheelObj.length) {
            this.stopwheel("MWSaasWorkRate");
            clearInterval(setwheel);
          }
        }, 100);
      }
    }

    if (
      saasfaqs &&
      (spotwindowposition.vertical >= saasfaqs.offsetTop - 400 ||
        window.location.hash == "#team")
    ) {
      var index = this.iswheeled
        .map((db) => db.wheelcontainer)
        .indexOf("MWSaasFaQs");
      if (index == -1) {
        var wheelObj = saasfaqs.getElementsByTagName("span");
        var startwheel = 0;
        var setwheel = setInterval(() => {
          if (wheelObj[startwheel]) {
            wheelObj[startwheel].classList.replace("xfadein", "xfadeout");
            wheelObj[startwheel].classList.remove("cs-margin-top-100");
          }
          startwheel += 1;
          if (startwheel >= wheelObj.length) {
            this.stopwheel("MWSaasFaQs");
            clearInterval(setwheel);
          }
        }, 100);
      }
    }

    if (
      saasaboutus &&
      (spotwindowposition.vertical >= saasaboutus.offsetTop - 500 ||
        window.location.hash == "#team")
    ) {
      var index = this.iswheeled
        .map((db) => db.wheelcontainer)
        .indexOf("MWSaasAboutus");
      if (index == -1) {
        var wheelObj = saasaboutus.getElementsByTagName("div");
        var startwheel = 0;
        var setwheel = setInterval(() => {
          if (wheelObj[startwheel]) {
            wheelObj[startwheel].classList.replace("xfadein", "xfadeout");
            wheelObj[startwheel].classList.remove("cs-margin-top-100");
          }
          startwheel += 1;
          if (startwheel >= wheelObj.length) {
            this.stopwheel("MWSaasAboutus");
            clearInterval(setwheel);
          }
        }, 100);
      }
    }

    if (
      saastestimonial &&
      (spotwindowposition.vertical >= saastestimonial.offsetTop - 500 ||
        window.location.hash == "#team")
    ) {
      var index = this.iswheeled
        .map((db) => db.wheelcontainer)
        .indexOf("MWSaasTestmonial");
      if (index == -1) {
        var wheelObj = saastestimonial.getElementsByTagName("span");
        var startwheel = 0;
        var setwheel = setInterval(() => {
          if (wheelObj[startwheel]) {
            wheelObj[startwheel].classList.replace("xfadein", "xfadeout");
            wheelObj[startwheel].classList.remove("cs-margin-top-100");
          }
          startwheel += 1;
          if (startwheel >= wheelObj.length) {
            this.stopwheel("MWSaasTestmonial");
            clearInterval(setwheel);
          }
        }, 100);
      }
    }
  },

  spinner: function () {
    const spinCtrl = { postion: "left" };

    iFunc = function () {
      var spinObjA = document.getElementsByClassName("spining-a");
      var spinObjB = document.getElementsByClassName("spining-b");

      for (var r = 0; r < spinObjA.length; r++) {
        if (spinCtrl.postion == "right") {
          spinObjA[r].classList.replace("float-right", "float-left");
          spinObjA[r].classList.replace("cs-width-20", "cs-width-30");
          spinObjA[r].classList.replace("cs-height-20", "cs-height-30");
          spinObjA[r].classList.replace(
            "lightsea-green-theme",
            "leaf-green-theme"
          );

          spinObjB[r].classList.replace("float-left", "float-right");
          spinObjB[r].classList.replace("cs-width-30", "cs-width-20");
          spinObjB[r].classList.replace("cs-height-30", "cs-height-20");
          spinObjB[r].classList.replace(
            "leaf-green-theme",
            "lightsea-green-theme"
          );
        } else if (spinCtrl.postion == "left") {
          spinObjA[r].classList.replace("float-left", "float-right");
          spinObjA[r].classList.replace("cs-width-30", "cs-width-20");
          spinObjA[r].classList.replace("cs-height-30", "cs-height-20");
          spinObjA[r].classList.replace(
            "leaf-green-theme",
            "lightsea-green-theme"
          );

          spinObjB[r].classList.replace("float-right", "float-left");
          spinObjB[r].classList.replace("cs-width-20", "cs-width-30");
          spinObjB[r].classList.replace("cs-height-20", "cs-height-30");
          spinObjB[r].classList.replace(
            "lightsea-green-theme",
            "leaf-green-theme"
          );
        }
      }

      spinCtrl.postion = spinCtrl.postion == "right" ? "left" : "right";
    };

    setInterval(() => {
      iFunc();
    }, 2000);
  },

  flip: function () {
    var j,
      index = 0,
      flips = document.getElementsByClassName("flip");

    if (!flips || flips.length === 0) return;

    setInterval(() => {
      index += 1;
      if (index == flips.length) {
        index = 0;
      }
      flips[index].classList.add("zind-4", "zoom-in");
      setTimeout(() => {
        flips[index].classList.replace("zoom-in", "zoom-out");
      }, 200);
      for (j = 0; j < flips.length; j++) {
        if (j != index)
          flips[j].classList.remove("zind-4", "zoom-in", "zoom-out");
      }
    }, 5000);
  },
};

window.addEventListener(
  "scroll",
  function () {
    init.wheelmotion();
  },
  false
);

window.addEventListener(
  "load",
  function () {
    init.flip();
    init.spinner();
  },
  false
);
