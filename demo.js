const vehicle = document.querySelector('#vehicle')
const hair = document.querySelector('#hair')
const copy = document.querySelector('#copy')
function update() {
  const fees = Number(vehicle.value) + (hair.checked ? 45 : 0)
  const options = [['Refresh',125],['Signature',225],['Restore',395]]
  document.querySelector('#totals').innerHTML = options.map(([name, price]) =>
    '<div class="row">' + name + '<strong>$' + (price + fees) + '</strong></div>').join('')
  copy.textContent = 'Copy example reply'
  return 'Here are the detailing options for your ' + vehicle.selectedOptions[0].text +
    (hair.checked ? ' including pet hair removal' : '') + '.\n' +
    options.map(([name, price]) => name + ' $' + (price + fees)).join('\n') +
    '\nPrices in USD before tax. Which package would you like?'
}
vehicle.onchange = hair.onchange = update
copy.onclick = async () => {
  const reply = update()
  try {
    await navigator.clipboard.writeText(reply)
    copy.textContent = 'Copied'
  } catch { window.prompt('Copy this reply',reply) }
}
update()
