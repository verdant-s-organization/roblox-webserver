const e = require('express');
const fs = require('fs');
const u = require('util');
const a = e();
const porn = 80;

a.set('view engine', 'ejs');
a.use((re, res, nex) => {
  console.log(re.originalUrl)
  nex();
});

a.get('/asset/', (req, res) => {
   try {
     const shit = req.query.id
     if (shit.includes("../")) { // the code works so i dont care
       res.send("hell no");
     } else {
       const data = fs.readFileSync(`./asset/${shit}`);
       res.send(data);
     }
   } catch(e) {
    res.status(404).send("404");
   }
});

a.use('/', e.static('pub'));

a.get('/Game/MachineConfiguration.ashx', (re, res) => {
  res.send("Fuck You");
});
a.get('/Game/MachineConfiguration.ashx', (re, res) => {
  res.send("Fuck You");
});
a.get('/game/GetCurrentUser.ashx', (re, res) => {
  res.send("Null");
});
a.get('/My/Places.aspx', (re, res) => {
  res.redirect('/');
});
a.get('/', (re, res) => {
  res.send('dave, stop sucking dick and actually make a good update for once!')
});
a.get('/Asset/CharacterFetch.ashx', (re, res) => {
  res.send('http://www.robloxx.vk/asset/?id=2;http://www.robloxx.vk/bodycolors/?hc=3&lac=2&llc=4&rac=8&rlc=1&tc=6;http://www.robloxx.vk/asset/?id=390970950')
});
a.get('/IDE/ClientToolbox.aspx', (re, res) => {
  res.render("toolbox.ejs");
});

a.get('/game/logout.aspx', (re, res) => {
  res.redirect('/')
});



a.get('/join', (re, res) => {
    const name = re.query.name
    const id = re.query.id
    const ip = re.query.ip
    const port = re.query.port
    const char = re.query.character
    res.render('join', {userid: `${id}`, username: `${name}`, serip: `${ip}`, serport: `${port}`, char: `${char}`});
});
a.get('/solo', (re, res) => {
    const name = re.query.name
    const id = re.query.id
    const char = re.query.character
    res.render('playsolo', {userid: `${id}`, username: `${name}`, char: `${char}`});
});
a.get('/bodycolors', (re, res) => {
    const hc = re.query.hc
    const lac = re.query.lac
    const rac = re.query.rac
    const llc = re.query.llc
    const rlc = re.query.rlc
    const tc = re.query.tc
    res.render('bodycolors', {headcolor: `${hc}`, leftarmcolor: `${lac}`, leftlegcolor: `${llc}`, rightarmcolor: `${rac}`, rightlegcolor: `${rlc}`, torsocolor: `${tc}`});
});
a.get('/characterfetch', (re, res) => {
    const char = re.query.character
    res.send(char);
});
a.get('/host', (re, res) => {
    const port = re.query.port
    res.render('host', {serport: `${port}`});
});



a.listen(porn, () => {
    console.log(`I am fucking running on ${porn}`); // porn is very verdant.
});