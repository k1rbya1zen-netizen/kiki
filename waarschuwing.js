let serial;
let portButton;
let selectedItems = [];
let items = [
  {name: "Jeans", quality: "low"},
  {name: "Blazer", quality: "high"},
  {name: "T-shirt", quality: "low"},
  {name: "Trui", quality: "high"},
  {name: "Sneakers", quality: "low"},
  {name: "Jas", quality: "high"},
  {name: "Schoenen", quality: "low"},
  {name: "Broek", quality: "high"},
  {name: "Jas 2", quality: "low"},
  {name: "Shirt", quality: "high"}
];

function setup() {
  noCanvas();
  serial = new p5.WebSerial();

  // Status feedback
  let statusDiv = createDiv('Arduino niet verbonden');
  statusDiv.id('status');

  // Koppel serial poort knop
  portButton = createButton('Koppel serial poort');
  portButton.mousePressed(() => {
    serial.requestPort();
  });

  // Updates status wanneer serial open is
  serial.on('open', () => {
    statusDiv.html('Arduino verbonden met serial poort!');
  });
  serial.on('close', () => {
    statusDiv.html('Arduino NIET verbonden');
  });

  createElement('h2', 'Selecteer 5 kledingstukken:');
  items.forEach((item, i) => {
    let btn = createButton(item.name);
    btn.mousePressed(() => selectItem(i, btn));
    btn.style('margin', '4px');
  });

  createElement('br');
  let okBtn = createButton('OK');
  okBtn.mousePressed(checkAnswers);
  okBtn.style('margin-top', '10px');

  createElement('div').id('feedback');
  createElement('div').id('aantal');
}

function selectItem(idx, btn){
  if(selectedItems.includes(idx)) {
    selectedItems = selectedItems.filter(i => i !== idx);
    btn.style('background', '');
  } else if(selectedItems.length < 5) {
    selectedItems.push(idx);
    btn.style('background', '#ffe4e1');
  }
}

function checkAnswers() {
  let goed = 0;
  let fout = 0;
  let kleurString = "";

  let feedback = '';
  selectedItems.forEach(idx => {
    let item = items[idx];
    if(item.quality === "low") {
      goed++;
      kleurString += "0";
      feedback += item.name + ": ✅ Goed<br>";
    } else {
      fout++;
      kleurString += "1";
      feedback += item.name + ": ❌ Fout<br>";
    }
  });

  document.getElementById('feedback').innerHTML = feedback;
  document.getElementById('aantal').innerHTML = `${goed} goed, ${fout} fout`;

  // Verstuur string naar Arduino
  if(serial.port){
    serial.write(kleurString);
  } else {
    document.getElementById('status').innerHTML = "Arduino NIET verbonden";
  }
}
