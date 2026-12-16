const DB = {
  easy: [
    {q:"ما هي أطول سورة في القرآن الكريم؟",o:["آل عمران","البقرة","النساء","الأعراف"],a:1},
    {q:"كم عدد أركان الإسلام؟",o:["أربعة","خمسة","ستة","سبعة"],a:1},
    {q:"في أي شهر هجري فُرض الصيام؟",o:["شعبان","رجب","رمضان","محرم"],a:2},
    {q:"ما اسم الغار الذي تعبد فيه النبي ﷺ قبل البعثة؟",o:["غار ثور","غار حراء","غار الجبل","غار النور"],a:1},
    {q:"كم عدد سور القرآن الكريم؟",o:["110","112","114","116"],a:2},
    {q:"ما السورة التي تعدل ثلث القرآن؟",o:["الفاتحة","الإخلاص","الكوثر","الناس"],a:1}
  ],
  med: [
    {q:"من هو الصحابي الملقب بـ (سيف الله المسلول)؟",o:["عمر بن الخطاب","علي بن أبي طالب","خالد بن الوليد","أبو عبيدة"],a:2},
    {q:"من الصحابي الوحيد الذي ذُكر اسمه في القرآن؟",o:["أبو بكر","زيد بن حارثة","بلال بن رباح","سلمان الفارسي"],a:1},
    {q:"في أي سنة هجرية وقعت غزوة بدر؟",o:["الأولى","الثانية","الثالثة","الخامسة"],a:1},
    {q:"ما السورة التي تسمى (عروس القرآن)؟",o:["يس","الرحمن","الملك","الواقعة"],a:1},
    {q:"من هي أول شهيدة في الإسلام؟",o:["خديجة","سمية بنت خياط","أسماء","فاطمة"],a:1},
    {q:"كم سنة استمرت الدعوة في مكة المكرمة؟",o:["10 سنوات","13 سنة","15 سنة","23 سنة"],a:1}
  ],
  hard: [
    {q:"ما السورة التي بدأت وانتهت بالتسبيح؟",o:["الحشر","الصف","الجمعة","التغابن"],a:0},
    {q:"من الصحابي الذي اهتز لموته عرش الرحمن؟",o:["حمزة","سعد بن معاذ","مصعب بن عمير","جعفر الطيار"],a:1},
    {q:"كم عدد السجدات في القرآن الكريم؟",o:["12","14","15","16"],a:2},
    {q:"ما السورة التي تخلو تماماً من حرف الميم؟",o:["الكوثر","العصر","الفلق","المسد"],a:0},
    {q:"من هو حبر الأمة وترجمان القرآن؟",o:["ابن مسعود","ابن عباس","أبي بن كعب","زيد بن ثابت"],a:1},
    {q:"ما السورة التي ذُكرت فيها البسملة مرتين؟",o:["التوبة","النمل","هود","الكهف"],a:1}
  ]
};

const LNAMES = {easy:"المستوى السهل",med:"المستوى المتوسط",hard:"المستوى الصعب"};
let lvl = "easy", list = [], idx = 0, sc = 0, curP = "";

document.querySelectorAll(".lvl").forEach(b => {
  b.onclick = () => {
    document.querySelectorAll(".lvl").forEach(x => x.classList.remove("act"));
    b.classList.add("act");
    lvl = b.dataset.l;
  };
});

const getP = () => JSON.parse(localStorage.getItem("iq_users") || "{}");
const saveP = (n, s) => {
  let p = getP();
  if (!p[n] || s > p[n]) p[n] = s;
  localStorage.setItem("iq_users", JSON.stringify(p));
};

function drawP() {
  let p = getP(), k = Object.keys(p), box = document.getElementById("savedBox"), pl = document.getElementById("plist");
  if (!k.length) { box.style.display = "none"; return; }
  box.style.display = "block"; pl.innerHTML = "";
  k.forEach(n => {
    let d = document.createElement("div"); d.className = "chip";
    d.innerHTML = `<span>${n}</span><span class="sc">${p[n]}</span><span class="del" style="color:#c0392b">×</span>`;
    d.onclick = (e) => {
      if (e.target.classList.contains("del")) {
        let all = getP(); delete all[n];
        localStorage.setItem("iq_users", JSON.stringify(all));
        drawP();
      } else { start(n); }
    };
    pl.appendChild(d);
  });
}

function start(n) {
  curP = n; list = DB[lvl]; idx = 0; sc = 0;
  document.getElementById("sc").innerText = "0";
  document.getElementById("dname").innerText = n;
  document.getElementById("dlvl").innerText = LNAMES[lvl];
  document.getElementById("s1").style.display = "none";
  document.getElementById("s3").style.display = "none";
  document.getElementById("s2").style.display = "block";
  load();
}

function load() {
  document.getElementById("nxt").style.display = "none";
  let c = document.getElementById("opts"); c.innerHTML = "";
  let q = list[idx]; document.getElementById("qtxt").innerText = (idx + 1) + ". " + q.q;
  q.o.forEach((t, i) => {
    let b = document.createElement("button"); b.type = "button"; b.className = "opt"; b.innerText = t;
    b.onclick = () => {
      c.querySelectorAll("button").forEach(x => x.disabled = true);
      if (i === q.a) { b.classList.add("ok"); sc++; document.getElementById("sc").innerText = sc; }
      else { b.classList.add("no"); c.querySelectorAll("button")[q.a].classList.add("ok"); }
      document.getElementById("nxt").style.display = "block";
    };
    c.appendChild(b);
  });
}

document.getElementById("loginBtn").onclick = () => {
  let v = document.getElementById("pname").value.trim();
  if (!v) { document.getElementById("err").style.display = "block"; return; }
  document.getElementById("err").style.display = "none";
  saveP(v, 0); start(v);
};

document.getElementById("nxt").onclick = () => {
  idx++;
  if (idx < list.length) load();
  else {
    saveP(curP, sc);
    document.getElementById("s2").style.display = "none";
    document.getElementById("s3").style.display = "block";
    document.getElementById("fname").innerText = curP;
    document.getElementById("flvl").innerText = LNAMES[lvl];
    document.getElementById("fsc").innerText = sc + " من " + list.length;
  }
};

document.getElementById("againBtn").onclick = () => start(curP);
document.getElementById("homeBtn").onclick = () => {
  document.getElementById("s3").style.display = "none";
  document.getElementById("s1").style.display = "block";
  document.getElementById("pname").value = ""; drawP();
};

document.getElementById("openSup").onclick = () => document.getElementById("sup").style.display = "flex";
document.getElementById("closeSup").onclick = () => document.getElementById("sup").style.display = "none";

drawP();
