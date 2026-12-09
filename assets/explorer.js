// ============================================================
// Network explorer on the thesis page.
// Each dot in the HTML carries three scores (0 = low, 3 = high):
//   data-cap   = AI capability exposure
//   data-use   = AI usage exposure
//   data-money = AI startup investment exposure
// Clicking a measure button recolours every dot.
// Moving the slider fades the links between jobs.
// ============================================================

// The four colours, from low exposure (light) to high (dark)
var colours = ['#DCE2FB', '#9AAAF0', '#4F66E0', '#1B2A9E'];

// Readable names shown under the network
var names = {
  cap: 'AI capability exposure',
  use: 'AI usage exposure',
  money: 'AI startup investment exposure'
};

// Find the pieces of the page we need
var dots = document.querySelectorAll('.node');
var buttons = document.querySelectorAll('.segmented button');
var caption = document.getElementById('measure-name');
var slider = document.getElementById('threshold');
var sliderValue = document.getElementById('threshold-value');
var links = document.getElementById('links');

// Colour the dots by "cap" when the page first loads
for (var i = 0; i < dots.length; i++) {
  dots[i].style.backgroundColor = colours[dots[i].dataset.cap];
}

// When a measure button is clicked
for (var b = 0; b < buttons.length; b++) {
  buttons[b].addEventListener('click', function (event) {
    var measure = event.currentTarget.dataset.measure;

    // 1. Mark only the clicked button as selected
    for (var k = 0; k < buttons.length; k++) {
      buttons[k].setAttribute('aria-pressed', 'false');
    }
    event.currentTarget.setAttribute('aria-pressed', 'true');

    // 2. Recolour every dot with that measure's score
    for (var j = 0; j < dots.length; j++) {
      dots[j].style.backgroundColor = colours[dots[j].dataset[measure]];
    }

    // 3. Update the caption
    caption.textContent = names[measure];
  });
}

// When the slider moves, fade the links and show the value
slider.addEventListener('input', function () {
  var value = Number(slider.value);
  sliderValue.textContent = (value / 100).toFixed(2);
  links.style.strokeOpacity = 1 - value / 110;
});
