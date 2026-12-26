import { DurableObject } from "cloudflare:workers";

// تیم:قدرت:بازیکن‌ها (G دروازه‌بان، D مدافع، M هافبک، F مهاجم)
const DATA = `اسپانیا:100:رودریM92,پائو کوبارسیD88,پدرو پوروD85,آیمریک لاپورتD84,دنی اولموM86,الکس بائناM82,نیکو ویلیامزF87,فران تورسF85
آرژانتین:98:لیونل مسیF95,امیلیانو مارتینزG90,انزو فرناندزM84,لائوتارو مارتینزF86,کریستین رومروD83
انگلیس:96:جود بلینگامM90,هری کینF89,جردن پیکفوردG85,بوکایو ساکاF86,دکلان رایسM84
فرانسه:95:کیلیان امباپهF96,مایکل اولیسهM88,عثمان دمبلهF86,آئورلین چوامنیM83,ویلیام سالیباD84
نروژ:88:ارلینگ هالندF92,اورجان نیلندG80,مارتین اودگاردM82,الکساندر سورلوثF78
بلژیک:86:شارل ده کتلارهM82,کوین دی بروینM85,روملو لوکاکوF80,تیبو کورتواG84
مراکش:85:یاسین بونوG82,اشرف حکیمیD83,سفیان امرابطM78,یوسف النصیریF76
سوئیس:83:یوهان مانزامبیM78,گریگور کوبلG81,گرانیت ژاکاM79,بریل امبولوF76
مکزیک:81:جولیان کینونسF76,ادسون آلوارزM75,گیرمو اوچوآG77,سانتیاگو خیمنسF74
کلمبیا:80:لوئیس دیازF82,خامس رودریگزM78,ریچارد ریوسM74,داوینسون سانچزD75
برزیل:84:وینیسیوس جونیورF88,آلیسونG85,کاسمیروM78,برونو گیمارایسM76,رودریگوF80
آمریکا:78:کریستین پولیشیچF80,وستون مک‌کنیM76,مت فریمنG74,یونوس موساM72
پرتغال:86:دیوگو کوشتاG84,کریستیانو رونالدوF80,برناردو سیلواM82,برونو فرناندزM81,رافائل لیائوF82
کانادا:75:آلفونسو دیویسD78,جاناتان دیویدF75,میلان بوریانF72,استفان اوستاکیوM70
مصر:77:محمد صلاحF88,مصطفی شوبیرG74,عمر مرموشF76,محمد الننیM70
پاراگوئه:74:اورلاندو خیلG73,میگل آلمیرونM74,خولیو انسیسوF71,گوستاوو گومزD70
هلند:82:ویرخیل فن دایکD83,ممفیس دپایF76,کدی خاکپوF79,فرنکی دی یونگM80
آلمان:81:جوشوا کیمیشM82,فلوریان ویرتزM84,جمال موسیالاM83,مانوئل نویرG80
ساحل عاج:73:سباستین هالرF72,فرانک کسیهM75,سیمون آدینگراF70,سرژ اوریهD72
کرواسی:76:لوکا مودریچM80,یوشکو گواردیولD78,آندره کراماریچF74,دومینیک لیواکوویچG74
ژاپن:75:تاکه‌فوسا کوبوF76,کائورو میتومایF76,واتارو اندوM73,زاکو سوزوکیG70
استرالیا:70:متیو رایانG72,هری سوتارD71,کریگ گودوینM70,میچل دوکF68
جمهوری دموکراتیک کنگو:69:سدریک باکامبوF70,یوان ویساF72,آرتور ماسواکوD68,لیونل امپاسیG66
غنا:70:محمد کودوسM74,توماس پارتیM73,اینیاکی ویلیامزF72,لارنس آتی-زیگیG67
اکوادور:71:مویسس کایسدوM75,پیرو هینکاپیهD73,انر والنسیاF70,هرنان گالینزG68
آفریقای جنوبی:68:رونوین ویلیامزG70,پرسی تاوF70,توبو موکویناM68,لایل فاسترF67
سوئد:73:الکساندر ایساکF80,دژان کولوسفسکیM76,ویکتور لیندلوفD73,روبن اولسنG70
اتریش:72:مارسل زابیتزرM75,کنراد لایمرM74,مارکو آرناتوویچF72,پاتریک پنتزG70
بوسنی و هرزگوین:69:ادین جکوF74,امرین دمیروویچG68,راده کرونیچM70,سئاد کولاشیناتسD68
الجزایر:70:ریاض محرزF76,اسماعیل بن ناصرM72,ایمن مهناویF70,الکسیس گندیوزG68
سنگال:72:سادیو مانهF78,کالیدو کولیبالیD75,ادوارد مندیG74,اسماعیلا سارF73
کیپ ورد:65:رایان مندسF66,جیمی مونتیروG64,ژوآو پائولوM63,ببهM63
ایران:68:مهدی طارمیF76,رامین رضاییانD70,سردار آزمونF72,علیرضا بیرانوندG70
کره جنوبی:70:سون هیونگ-مینF80,کیم مین-جهD75,لی کانگ-اینM74,جو هئون-ووG69
ترکیه:70:هاکان چالهان‌اوغلوM78,آردا گولرM76,کنعان ییلدیزF74,اوگورجان چاکیرG70
اسکاتلند:67:اندی رابرتسونD74,جان مک‌گینM72,اسکات مک‌تومینایM71,آنگوس گانG68
اروگوئه:74:فدریکو والوردهM78,داروین نونیسF76,رونالد آرائوخوD75,سرخیو روچتG73
عربستان سعودی:64:سالم الدوساریF70,فراس البریکانF68,محمد العویسG67,سلمان الفرجM65
چک:66:پاتریک شیکF73,توماش سوچکM72,یندژی ستانیکG69,ولادیمیر کوفالD68
نیوزیلند:62:کریس وودF70,لیبراتو کاکاچM63,مکس کروکG62,جو بلD63
قطر:63:اکرم عفیفF72,المعز علیF69,مشعل برشمG65,حسن الهیدوسM66
کوراسائو:60:لواندو باکوناM64,تاهیت چونگM63,الوی چروG61,یورین گایاریF61
پاناما:61:مایکل موریلوD66,آدالبرتو کاراسکیاM64,اورلاندو موسکوئراG63,خوزه فاخاردوF62
اردن:60:موسی التعماریF66,یازان النعیماتG63,نور الدهنM62,علی اولوانF62
هائیتی:58:دانکن مک‌گینM62,فرانتزدی پیروF61,جانی پلاسیدG60,ریکاردو آدلD59
ازبکستان:62:الدار شومورودوفF68,عباس بیک فیض‌الله‌یفM65,اوتکیر یوسوپوفG64,جلال‌الدین ماشاریپوفM64
تونس:63:یوسف مساکنیM68,ایلیاس اسخیریG66,هانیبال مجبریM65,الیاس العیدونیF64
عراق:59:ایمن حسینF67,زیاد رشیدG64,علی جاسمM63,مهند علیF62`.split("\n").map(l => l.split(":"));
const TEAMS = DATA.map(r => r[0]);
const POWER = Object.fromEntries(DATA.map(r => [r[0], r[1]]));
const DAY = 864e5, H12 = DAY / 2;
const digits = s => s.replace(/[۰-۹٠-٩]/g, d => "۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩".indexOf(d) % 10);
const left = ms => `${Math.floor(ms / DAY)} روز و ${Math.floor(ms / 36e5) % 24} ساعت و ${Math.floor(ms / 6e4) % 60} دقیقه`;

const BACK = "🔙 منو", GUIDE = "❓ راهنما";
const MENU = {
  owner: { "➕ ثبت دسته": "ثبت", "🔁 تمدید": "تمدید", "⛔ قطع": "قطع", "📋 دسته‌ها": "دسته‌ها", "👟 افزودن بازیکن": "بازیکن" },
  manager: { "⏳ زمان اشتراک": "زمان", "👥 اعضا": "اعضا", "🗑 حذف تیم": "حذف", "📅 ثبت بازی": "بازی", "🏁 ثبت نتیجه": "نتیجه" },
  team: { "📊 تیم من": "تیم من", "👀 بازیکنان": "بازیکنان", "🛒 خرید": "خرید", "🔄 معاوضه": "معاوضه", "⚽ خرید گل": "گل", "📩 پیشنهادها": "پیشنهادها", "📣 بیانیه": "بیانیه" }
};
const GUIDES = {
  owner: "راهنمای مالک\n۱. ربات رو عضو و ادمین کانال کن و توی کانال /id بفرست.\n۲. مدیر توی چت خصوصی ربات /id بفرسته.\n۳. «ثبت دسته» رو بزن و دو شناسه و اسم رو وارد کن.\n۴. کد ۴ رقمی رو به اعضا بده.",
  manager: "راهنمای مدیر\nبازی رو حداقل ۱۲ ساعت قبل ثبت کن. اعلامیه‌ها خودکار میرن توی کانال. بعد از بازی «ثبت نتیجه» رو بزن تا سکه‌ها حساب بشه.",
  team: "راهنمای تیم‌دار\nخرید، معاوضه و گل فقط توی ۱۲ ساعت قبل از بازی تیمت بازه.\nهر گل ۱۰۰۰ سکه‌ست. گل زده +۵۰ و گل خورده −۴۰ سکه.\nپیشنهادهای رسیده توی «پیشنهادها» هستن.\nبیانیه هفته‌ای یک باره."
};

export class Bot extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.env = env;
    [
      "groups(code TEXT PRIMARY KEY,name TEXT,manager TEXT,channel TEXT,expire INT,active INT)",
      "teams(code TEXT,team TEXT,user TEXT,coins INT,goals INT,said INT,PRIMARY KEY(code,team))",
      "catalog(team TEXT,name TEXT,a INT,d INT,c INT,PRIMARY KEY(team,name))",
      "players(code TEXT,team TEXT,name TEXT,a INT,d INT,c INT,PRIMARY KEY(code,name))",
      "offers(id INTEGER PRIMARY KEY,code TEXT,buyer TEXT,seller TEXT,want TEXT,give TEXT,price INT,turn TEXT,status TEXT)",
      "matches(id INTEGER PRIMARY KEY,code TEXT,t1 TEXT,t2 TEXT,at INT,stage INT)",
      "drafts(user TEXT PRIMARY KEY,msg TEXT)",
      "seen(id TEXT PRIMARY KEY)",
      "state(user TEXT PRIMARY KEY,data TEXT)"
    ].forEach(t => this.q("CREATE TABLE IF NOT EXISTS " + t));
    for (const [team, , list] of DATA)
      for (const x of list.split(",")) {
        // مهاجم: حمله، مدافع و دروازه‌بان: دفاع، هافبک: خلاقیت
        const name = x.slice(0, -3), pos = x.slice(-3, -2), p = +x.slice(-2);
        this.q("INSERT OR IGNORE INTO catalog VALUES(?,?,?,?,?)", team, name,
          pos === "F" ? p : 0, pos === "D" || pos === "G" ? p : 0, pos === "M" ? p : 0);
      }
  }
  q(sql, ...p) { return this.ctx.storage.sql.exec(sql, ...p).toArray(); }
  one(sql, ...p) { return this.q(sql, ...p)[0]; }

  async api(method, body) {
    const r = await fetch(`https://botapi.rubika.ir/v3/${this.env.TOKEN}/${method}`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
    });
    const out = await r.text();
    console.log(method, out);
    return out;
  }
  send(chat_id, text, buttons) {
    const body = { chat_id, text };
    if (buttons) {
      const rows = [];
      for (let i = 0; i < buttons.length; i += 3)
        rows.push({ buttons: buttons.slice(i, i + 3).map(b => ({ id: b, type: "Simple", button_text: b })) });
      body.chat_keypad = { rows, resize_keyboard: true };
      body.chat_keypad_type = "New";
    }
    return this.api("sendMessage", body);
  }

  roster(code, team) { return this.q("SELECT * FROM players WHERE code=? AND team=?", code, team); }
  power(code, team) {
    const p = this.roster(code, team), t = this.one("SELECT * FROM teams WHERE code=? AND team=?", code, team);
    const sum = k => p.reduce((s, x) => s + x[k], 0);
    return `🏳️ ${team} (قدرت پایه: ${POWER[team]})\nحمله: ${sum("a")} | دفاع: ${sum("d")} | خلاقیت: ${sum("c")}\nمجموع: ${sum("a") + sum("d") + sum("c")} | بازیکن: ${p.length}\nسکه: ${t?.coins ?? 0} | گل خریده‌شده: ${t?.goals ?? 0}`;
  }

  // سؤال‌های مرحله‌به‌مرحله‌ی هر دکمه: [متن سؤال، گزینه‌ها]
  steps(cmd, a, code, me) {
    const names = (sql, ...p) => this.q(sql, ...p).map(x => x.v);
    const owned = () => names("SELECT team v FROM teams WHERE code=? AND user IS NOT NULL", code);
    const others = () => owned().filter(t => t !== me?.team);
    const squad = t => names("SELECT name v FROM players WHERE code=? AND team=?", code, t);
    const codes = () => [`کدوم دسته؟\n${names("SELECT code||' : '||name v FROM groups").join("\n")}`, names("SELECT code v FROM groups")];
    const num = ["۱", "۲", "۳", "۴", "۵"], score = ["0", "1", "2", "3", "4", "5", "6"];
    const flows = {
      "ثبت": [() => ["شناسه‌ی مدیر:"], () => ["شناسه‌ی کانال:"], () => ["اسم کانال:"]],
      "تمدید": [codes], "قطع": [codes],
      "بازیکن": [() => ["تیم:", TEAMS], () => ["اسم بازیکن:"], () => ["حمله (عدد):"], () => ["دفاع (عدد):"], () => ["خلاقیت (عدد):"]],
      "حذف": [() => ["کدوم تیم؟", owned()]],
      "بازی": [() => ["تیم اول:", owned()], () => ["تیم دوم:", owned().filter(t => t !== a[0])], () => ["چند ساعت دیگه؟ (حداقل ۱۲)", ["12", "24", "48"]]],
      "نتیجه": [() => ["تیم اول:", owned()], () => [`گل ${a[0]}:`, score], () => ["تیم دوم:", owned().filter(t => t !== a[0])], () => [`گل ${a[2]}:`, score]],
      "بازیکنان": [() => ["کدوم تیم؟", TEAMS]],
      "خرید": [() => ["از کدوم تیم؟", others()], () => ["کدوم بازیکن؟", squad(a[0])], () => ["چند سکه؟", ["50", "100", "200", "300"]]],
      "معاوضه": [() => ["با کدوم تیم؟", others()], () => ["بازیکن خودت:", squad(me?.team)], () => ["بازیکن اون:", squad(a[0])], () => ["سکه‌ی اضافه؟", ["0", "50", "100"]]],
      "گل": [() => ["چند گل؟ (هر گل ۱۰۰۰ سکه)", ["1", "2", "3"]]],
      "بیانیه": [() => ["متن بیانیه رو بفرست:"]],
      "متقابل": [() => [""], () => ["قیمت جدید؟", ["50", "100", "200", "300"]]]
    };
    return flows[cmd] || [];
  }

  async handle(u) {
    const m = u.new_message;
    if (u.type !== "NewMessage" || !m) return;
    const chat = u.chat_id, id = chat + m.message_id;
    if (this.one("SELECT id FROM seen WHERE id=?", id)) return;
    this.q("INSERT INTO seen VALUES(?)", id);
    const owner = chat === this.env.OWNER_CHAT_ID;
    if (owner && m.forwarded_from)
      return this.send(chat, "شناسه: " + (m.forwarded_from.from_chat_id || "پیدا نشد"));
    let raw = (m.text || "").trim();
    if (raw === "/id") return this.send(chat, "شناسه: " + chat);
    if (!chat.startsWith("b0")) return; // پیام‌های کانال و گروه نادیده گرفته می‌شن

    const boss0 = this.one("SELECT * FROM groups WHERE manager=? ORDER BY expire DESC", chat);
    const me0 = this.one("SELECT * FROM teams WHERE user=?", chat);
    const role = owner ? "owner" : boss0 ? "manager" : me0 ? "team" : null;
    const menu = role ? [...Object.keys(MENU[role]), GUIDE] : undefined;
    const saved = this.one("SELECT data FROM state WHERE user=?", chat);
    let st = saved && JSON.parse(saved.data);
    this.q("DELETE FROM state WHERE user=?", chat);
    const keep = x => this.q("INSERT OR REPLACE INTO state VALUES(?,?)", chat, JSON.stringify(x));

    if (raw === BACK || raw === "/start") return this.send(chat, role ? "منوی اصلی" : "کد دسته‌ی خود را وارد کنید", menu);
    if (raw === GUIDE) return this.send(chat, role ? GUIDES[role] : "کد ۴ رقمی دسته رو بفرست و تیمت رو انتخاب کن.", menu);
    const offer = raw.match(/(تایید|رد|متقابل) (\d+)$/);
    const picked = role && MENU[role][raw];
    if (offer) {
      st = offer[1] === "متقابل" ? { cmd: "متقابل", a: [offer[2]] } : null;
      raw = `${offer[1]}، ${offer[2]}`;
    } else if (picked) {
      st = { cmd: picked, a: [] };
    } else if (st?.cmd === "join") {
      raw = `${st.a[0]}|${raw}`;
      st = null;
    } else if (st) st.a.push(raw);
    if (st) {
      const flow = this.steps(st.cmd, st.a, (boss0 || me0)?.code, me0);
      const step = flow[st.a.length];
      if (step) {
        const [text, options = []] = step();
        keep(st);
        return this.send(chat, text, [...options, BACK]);
      }
            raw = [st.cmd, ...st.a].join("، ");
    }
    const [cmd, ...a] = raw.split(/[،,]/).map(s => s.trim());
    const n = i => parseInt(digits(a[i] || ""), 10);
    const say = (t, b) => this.send(chat, t, b || menu);

    if (owner) {
      if (cmd === "ثبت" && a.length >= 3) {
        let code;
        do code = String(1000 + crypto.getRandomValues(new Uint32Array(1))[0] % 9000);
        while (this.one("SELECT code FROM groups WHERE code=?", code));
        this.q("INSERT INTO groups VALUES(?,?,?,?,?,1)", code, a[2], a[0], a[1], Date.now() + 30 * DAY);
        TEAMS.forEach(t => this.q("INSERT INTO teams VALUES(?,?,NULL,600,0,0)", code, t));
        this.q("INSERT INTO players SELECT ?,team,name,a,d,c FROM catalog", code);
        return say("✅ ثبت شد. کد: " + code);
      }
      if (cmd === "تمدید" || cmd === "قطع") {
        const c = digits(a[0] || "");
        if (!this.one("SELECT code FROM groups WHERE code=?", c)) return say("کد پیدا نشد");
        if (cmd === "تمدید") this.q("UPDATE groups SET active=1,expire=? WHERE code=?", Date.now() + 30 * DAY, c);
        else this.q("UPDATE groups SET active=0 WHERE code=?", c);
        return say("✅ انجام شد");
      }
      if (cmd === "دسته‌ها" || cmd === "دسته ها")
        return say(this.q("SELECT g.*,(SELECT COUNT(*) FROM teams t WHERE t.code=g.code AND user IS NOT NULL) k FROM groups g")
          .map(g => `${g.name} | کد ${g.code}\nمدیر: ${g.manager}\nتیم‌ها: ${g.k}\n${g.active && g.expire > Date.now() ? "فعال، " + left(g.expire - Date.now()) : "غیرفعال"}`).join("\n\n") || "خالیه");
      if (cmd === "بازیکن" && TEAMS.includes(a[0]) && a[1] && [2, 3, 4].every(i => n(i) >= 0)) {
        this.q("INSERT OR REPLACE INTO catalog VALUES(?,?,?,?,?)", a[0], a[1], n(2), n(3), n(4));
        this.q("INSERT OR IGNORE INTO players SELECT code,?,?,?,?,? FROM groups", a[0], a[1], n(2), n(3), n(4));
        return say("✅ بازیکن ثبت شد");
      }
    }

    const boss = this.one("SELECT * FROM groups WHERE manager=? ORDER BY expire DESC", chat);
    let me = this.one("SELECT * FROM teams WHERE user=?", chat);
    const g = boss || (me && this.one("SELECT * FROM groups WHERE code=?", me.code));

    if (!g) {
      if (owner) return say("از دکمه‌ها استفاده کن");
      const code = digits(raw.split("|")[0]), team = raw.split("|")[1];
      const found = this.one("SELECT * FROM groups WHERE code=? AND active=1 AND expire>?", code, Date.now());
      if (!found) return say("کد دسته‌ی خود را وارد کنید");
      if (team) {
        const ok = this.one("UPDATE teams SET user=? WHERE code=? AND team=? AND user IS NULL RETURNING team", chat, code, team);
        return say(ok ? `✅ تیم ${team} مال تو شد` : "این تیم خالی نیست", ok ? [...Object.keys(MENU.team), GUIDE] : undefined);
      }
      const free = this.q("SELECT team FROM teams WHERE code=? AND user IS NULL", code).map(x => x.team);
      keep({ cmd: "join", a: [code] });
      return say(`کانال: ${found.name}\nیه تیم انتخاب کن:`, [...free, BACK]);
    }
    if (!g.active || g.expire <= Date.now()) return say("اشتراک شما تمام شده");
    const code = g.code;
    const team = t => this.one("SELECT * FROM teams WHERE code=? AND team=?", code, t);

    if (boss) {
      if (cmd === "زمان") return say(left(g.expire - Date.now()));
      if (cmd === "اعضا") return say(this.q("SELECT team FROM teams WHERE code=? AND user IS NOT NULL", code).map(x => x.team).join("\n") || "هنوز کسی نیست");
      if (cmd === "حذف" && team(a[0])) {
        this.q("UPDATE teams SET user=NULL WHERE code=? AND team=?", code, a[0]);
        return say("✅ تیم آزاد شد");
      }
      if (cmd === "بازی" && team(a[0]) && team(a[1]) && n(2) >= 12) {
        this.q("INSERT INTO matches(code,t1,t2,at,stage) VALUES(?,?,?,?,0)", code, a[0], a[1], Date.now() + n(2) * 36e5);
        return say("✅ بازی ثبت شد");
      }
      if (cmd === "نتیجه" && team(a[0]) && team(a[2]) && n(1) >= 0 && n(3) >= 0) {
        const add = (t, f, c) => this.q("UPDATE teams SET coins=coins+?,goals=0 WHERE code=? AND team=?", f * 50 - c * 40, code, t);
        add(a[0], n(1), n(3)); add(a[2], n(3), n(1));
        return say("✅ سکه‌ها به‌روز شد");
      }
      return say("از دکمه‌ها استفاده کن");
    }

    if (cmd === "تیم من") return say(this.power(code, me.team) + "\n\n" + this.roster(code, me.team).map(p => p.name).join("\n"));
    if (cmd === "بازیکنان" && team(a[0])) return say(this.roster(code, a[0]).map(p => `${p.name}: ${p.a + p.d + p.c}`).join("\n") || "بازیکنی ثبت نشده");
    if (cmd === "بیانیه" && a.length) {
      if (Date.now() - me.said < 7 * DAY) return say("فقط هفته‌ای یک بار می‌تونی بیانیه بدی");
      this.q("INSERT OR REPLACE INTO drafts VALUES(?,?)", chat, String(m.message_id));
      return say("ارسال بشه؟", ["تأیید و ارسال به کانال", BACK]);
    }
    if (cmd === "تأیید و ارسال به کانال") {
      const d = this.one("SELECT msg FROM drafts WHERE user=?", chat);
      if (!d || Date.now() - me.said < 7 * DAY) return say("بیانیه‌ای برای ارسال نیست");
      this.q("DELETE FROM drafts WHERE user=?", chat);
      this.q("UPDATE teams SET said=? WHERE code=? AND team=?", Date.now(), code, me.team);
      await this.api("forwardMessage", { from_chat_id: chat, message_id: d.msg, to_chat_id: g.channel });
      return say("✅ فرستاده شد");
    }

    if (cmd === "پیشنهادها") {
      const list = this.q("SELECT * FROM offers WHERE code=? AND turn=? AND status='open'", code, me.team);
      return say(list.map(o => `${o.id}) خریدار ${o.buyer}، فروشنده ${o.seller}\n${o.want}${o.give ? " با " + o.give : ""}، ${o.price} سکه`).join("\n\n") || "پیشنهادی نداری",
        list.length ? [...list.flatMap(o => [`✅ تایید ${o.id}`, `❌ رد ${o.id}`, `🔁 متقابل ${o.id}`]), BACK] : undefined);
    }
    const open = t => this.one("SELECT id FROM matches WHERE code=? AND (t1=? OR t2=?) AND stage<2 AND at>? AND at<=?", code, t, t, Date.now(), Date.now() + H12);
    const has = (t, p) => this.one("SELECT name FROM players WHERE code=? AND team=? AND name=?", code, t, p);
    if (["خرید", "معاوضه", "گل", "تایید", "متقابل"].includes(cmd) && !open(me.team))
      return say("خرید فقط توی ۱۲ ساعت قبل از بازی تیمت بازه");

    if (cmd === "گل" && n(0) > 0) {
      const cost = n(0) * 1000;
      if (me.coins < cost) return say("سکه کافی نداری");
      this.q("UPDATE teams SET coins=coins-?,goals=goals+? WHERE code=? AND team=?", cost, n(0), code, me.team);
      return say("✅ گل خریده شد");
    }
    if (cmd === "خرید" || cmd === "معاوضه") {
      const swap = cmd === "معاوضه", other = team(a[0]);
      const give = swap ? a[1] : null, want = swap ? a[2] : a[1];
      const price = swap ? (n(3) || 0) : n(2);
      if (!other?.user || other.team === me.team || !has(other.team, want) || (swap && !has(me.team, give)) || !(price >= 0))
        return say("درخواست درست نیست (تیم باید صاحب داشته باشه)");
      const o = this.one("INSERT INTO offers(code,buyer,seller,want,give,price,turn,status) VALUES(?,?,?,?,?,?,?,'open') RETURNING id", code, me.team, other.team, want, give, price, other.team);
      await this.send(other.user, `📩 پیشنهاد ${o.id} از ${me.team}\nمی‌خواد: ${want}${give ? "\nمی‌ده: " + give : ""}\nسکه: ${price}`, [`✅ تایید ${o.id}`, `❌ رد ${o.id}`, `🔁 متقابل ${o.id}`, BACK]);
      return say("✅ فرستاده شد");
    }
    if (["تایید", "رد", "متقابل"].includes(cmd)) {
      const o = this.one("SELECT * FROM offers WHERE id=? AND code=? AND turn=? AND status='open'", n(0), code, me.team);
      if (!o) return say("پیشنهادی با این شماره منتظر تو نیست");
      const otherName = o.buyer === me.team ? o.seller : o.buyer;
      const other = team(otherName);
      let note;
      if (cmd === "رد") {
        this.q("UPDATE offers SET status='no' WHERE id=?", o.id);
        note = `❌ پیشنهاد ${o.id} رد شد`;
      } else if (cmd === "متقابل") {
        if (!(n(1) >= 0)) return say("قیمت رو بنویس");
        this.q("UPDATE offers SET price=?,turn=? WHERE id=?", n(1), otherName, o.id);
        note = `🔁 پیشنهاد متقابل ${o.id}: ${n(1)} سکه\nاز «پیشنهادها» جواب بده`;
      } else {
        if (team(o.buyer).coins < o.price || !has(o.seller, o.want) || (o.give && !has(o.buyer, o.give)))
          return say("سکه کافی نیست یا بازیکن جابه‌جا شده");
        const move = (p, t) => this.q("UPDATE players SET team=? WHERE code=? AND name=?", t, code, p);
        const pay = (t, v) => this.q("UPDATE teams SET coins=coins+? WHERE code=? AND team=?", v, code, t);
        move(o.want, o.buyer);
        if (o.give) move(o.give, o.seller);
        pay(o.buyer, -o.price); pay(o.seller, o.price);
        this.q("UPDATE offers SET status='ok' WHERE id=?", o.id);
        note = `✅ انتقال ${o.id} انجام شد`;
      }
      if (other.user) await this.send(other.user, note);
      return say(cmd === "متقابل" ? "✅ فرستاده شد" : note);
    }
    return say("از دکمه‌ها استفاده کن");
  }

  async tick() {
    const now = Date.now();
    const due = this.q("SELECT m.*,g.channel FROM matches m JOIN groups g ON g.code=m.code WHERE g.active=1 AND g.expire>? AND ((stage=0 AND at<=?) OR (stage=1 AND at<=?))", now, now + H12, now);
    for (const x of due) {
      this.q("UPDATE matches SET stage=stage+1 WHERE id=?", x.id);
      const when = new Date(x.at).toLocaleString("fa-IR", { timeZone: "Asia/Tehran" });
      const head = x.stage === 0
        ? `📢 ${x.t1} - ${x.t2}\nزمان: ${when}\nتا ۱۲ ساعت دیگه خرید بازیکن و گل بازه`
        : `🔔 اعلامیه‌ی نهایی ${x.t1} - ${x.t2}`;
      const deals = x.stage === 0 ? "" : "\n\nانتقال‌ها:\n" + (this.q("SELECT * FROM offers WHERE code=? AND status='ok' AND (buyer IN (?,?) OR seller IN (?,?))", x.code, x.t1, x.t2, x.t1, x.t2)
        .map(o => `${o.want}: ${o.seller} ← ${o.buyer}`.replace("←", "به") + (o.give ? ` (با ${o.give})` : "")).join("\n") || "هیچ");
      await this.send(x.channel, `${head}\n\n${this.power(x.code, x.t1)}\n\n${this.power(x.code, x.t2)}${deals}`);
    }
  }
}

const stub = env => env.BOT.get(env.BOT.idFromName("main"));

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!env.SECRET || !env.TOKEN) return new Response("TOKEN و SECRET رو تنظیم کن");
    if (url.pathname === `/setup/${env.SECRET}`) {
      const results = [];
      for (const type of ["ReceiveUpdate", "ReceiveInlineMessage"]) {
        const r = await fetch(`https://botapi.rubika.ir/v3/${env.TOKEN}/updateBotEndpoints`, {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: `${url.origin}/hook/${env.SECRET}`, type })
        });
        results.push(await r.text());
      }
      return new Response(results.join("\n"));
    }
    if (req.method === "POST" && url.pathname.startsWith(`/hook/${env.SECRET}`)) {
      const body = await req.json().catch(() => ({}));
      console.log(JSON.stringify(body));
      if (body.update) await stub(env).handle(body.update);
      else if (body.inline_message) {
        const i = body.inline_message;
        await stub(env).handle({ type: "NewMessage", chat_id: i.chat_id, new_message: i });
      }
      return Response.json({ status: "OK" });
    }
    return new Response("Bot is running");
  },
  async scheduled(event, env) { await stub(env).tick(); }
};
