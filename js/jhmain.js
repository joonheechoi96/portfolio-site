// ScrollMagic 사용
// init controller
const controller = new ScrollMagic.Controller();

const spyEls = document.querySelectorAll(".scroll-spy");
//console.log(spyEls);

spyEls.forEach(function (spyEl, index) {
  // create a scene
  console.log(spyEl, index);
  new ScrollMagic.Scene({
    triggerElement: spyEl, //감시할 장면 추가 및 옵션 지정
    triggerHook: 0.5, // 화면의 50% 지점에서 보여짐 여부 감시 (0~1 지정)\
  })
    .setClassToggle(spyEl, "show") // 요소가 화면에 보이면 show 클래스 추가
    .addTo(controller); // 컨트롤ㄹ에 장면을 할당 (필수!)
});
