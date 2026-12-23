/* Scene flow. */
(() => {
  const $ = s => document.querySelector(s);
  const names = $('#names');
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const [no1, no2] = [...document.querySelectorAll('.no')].map(Runaway.setup);
  const centre = () => [innerWidth / 2, innerHeight / 2];

  $('#yes1').addEventListener('click', async () => {
    no1.hide();
    $('#s1').classList.remove('on');
    names.classList.add('show');
    FX.burst(...centre(), 130);
    await wait(1800); FX.burst(...centre(), 60, 'star');
    await wait(3200); names.classList.add('top');
    document.body.classList.add('proposal');
    FX.setMode('proposal');
    await wait(1500); $('#s2').classList.add('on');
  }, { once: true });

  $('#yes2').addEventListener('click', async () => {
    no2.hide();
    $('#s2').classList.remove('on');
    names.classList.remove('show');
    document.body.classList.add('finale');
    FX.burst(...centre(), 150);
    FX.setMode('finale');
    await wait(900); $('#s3').classList.add('on');
    for (let i = 0; i < 6; i++) { FX.firework(); await wait(350); }
  }, { once: true });

  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    $('#fx').style.translate = `${(e.clientX / innerWidth - .5) * -12}px ${(e.clientY / innerHeight - .5) * -12}px`;
  });
})();
