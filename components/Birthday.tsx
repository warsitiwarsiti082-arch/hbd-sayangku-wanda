"use client";

import { useState } from "react";
import Image from "next/image";
import { birthday, photoList } from "../lib/birthday";

type Stage = "cover" | "keys" | "wrong" | "success" | "wish" | "letter" | "gallery" | "final";
const choices = ["15-05-06", "23-05-06", "05-06-06", "12-12-26", "02-06-06", "15-06-06"];

export default function Birthday() {
  const [stage, setStage] = useState<Stage>("cover");
  const [wrongKey, setWrongKey] = useState("");
  const [musicOn, setMusicOn] = useState(false);

  function chooseKey(key: string) {
    if (key === birthday.secretKey) setStage("success");
    else { setWrongKey(key); setStage("wrong"); }
  }

  return (
    <main className="site-shell">
      <div className="top-note">a little surprise, made just for you ♡</div>
      <div className="paper-frame">
        <div className="corner corner-left">❦</div><div className="corner corner-right">❦</div>
        <button className="music-toggle" onClick={() => setMusicOn(!musicOn)} aria-label="Toggle music">
          {musicOn ? "♫ Music on" : "♫ Music off"}
        </button>

        {stage === "cover" && <section className="panel cover-panel">
          <div className="tiny-label">A SPECIAL DAY FOR</div>
          <div className="cake">🎂</div>
          <h1 className="script-title">Happy Birthday</h1>
          <h2 className="name-title">{birthday.shortName}</h2>
          <p className="subline">my favorite person · {birthday.date}</p>
          <p className="cover-copy">{birthday.intro}<br/>Sebelum membuka hadiahnya, ada satu hal kecil yang harus kamu temukan.</p>
          <button className="primary-btn" onClick={() => setStage("keys")}>Open your surprise <span>→</span></button>
        </section>}

        {stage === "keys" && <section className="panel key-panel">
          <p className="eyebrow">A LITTLE SECRET</p>
          <h1 className="script-title">Pilih Kata Kunci</h1>
          <p className="subline">untuk membuka hadiah kecil ini</p>
          <div className="key-grid">{choices.map((key) => <button className="key-btn" key={key} onClick={() => chooseKey(key)}>{key}</button>)}</div>
          <p className="hint">Petunjuk: pilih tanggal rahasia yang pernah diberikan ♡</p>
          <button className="text-btn" onClick={() => setStage("cover")}>← Back</button>
        </section>}

        {stage === "wrong" && <section className="dialog-panel">
          <div className="dialog-face">☹</div><h2>! Kata Kunci Salah !</h2>
          <p>Belum tepat, coba ingat sekali lagi ya.</p>
          <button className="light-btn" onClick={() => setStage("keys")}>Back</button>
        </section>}

        {stage === "success" && <section className="dialog-panel">
          <div className="dialog-face">☺</div><h2>Yayyy Berhasil !!</h2>
          <p>Kejutannya berhasil dibuka.</p>
          <button className="light-btn" onClick={() => setStage("wish")}>Next</button>
        </section>}

        {stage === "wish" && <section className="panel wish-panel">
          <p className="eyebrow">TODAY IS YOUR DAY</p><div className="cake big-cake">🎂</div>
          <h1 className="script-title">Happy Birthday</h1><h2 className="name-title">My Favorite Person!</h2>
          <p className="subline">Untuk Wanda Ulima Alfreda ♡</p>
          <button className="primary-btn" onClick={() => setStage("letter")}>Next →</button>
        </section>}

        {stage === "letter" && <section className="letter-panel">
          <div className="letter-photo"><Image src={photoList[0]} alt="Foto Wanda" fill sizes="(max-width: 700px) 40vw, 220px" /></div>
          <div className="letter-copy"><p className="eyebrow">A LETTER FOR YOU</p><h1 className="script-title">Happy Birthday, Wanda</h1>
            <p>Selamat ulang tahun untuk seseorang yang hari ini sedang bertambah usia. Semoga hari-harimu selalu dipenuhi hal-hal baik, tawa yang tulus, dan orang-orang yang membuatmu merasa dihargai.</p>
            <p>Terima kasih sudah menjadi dirimu sendiri. Semoga semua harapan yang kamu simpan pelan-pelan menemukan jalannya. Saat ada hari yang terasa berat, semoga kamu selalu ingat bahwa kamu berharga dan layak mendapatkan kebahagiaan.</p>
            <p>Semoga tahun ini membawa banyak cerita baru, kesempatan baik, dan kenangan indah yang kelak membuatmu tersenyum saat mengingatnya.</p>
            <p className="signature">With warm wishes, always ♡</p>
          </div>
          <button className="primary-btn" onClick={() => setStage("gallery")}>Next →</button>
        </section>}

        {stage === "gallery" && <section className="gallery-panel">
          <p className="eyebrow">LITTLE MOMENTS</p><h1 className="script-title">A Gallery for Wanda</h1>
          <p className="subline">Beberapa potret untuk merayakan hari spesialmu ♡</p>
          <div className="photo-grid">{photoList.map((photo, i) => <figure className="photo-card" key={photo}><div className="photo-wrap"><Image src={photo} alt={`Wanda ${i + 1}`} fill sizes="(max-width: 700px) 42vw, 220px" /></div><figcaption>Beautiful Wanda · {i + 1}</figcaption></figure>)}</div>
          <button className="primary-btn" onClick={() => setStage("final")}>One last thing →</button>
        </section>}

        {stage === "final" && <section className="panel final-panel">
          <div className="rose">🌹</div><p className="eyebrow">FROM THE BOTTOM OF MY HEART</p>
          <h1 className="script-title">I Love You, Wanda</h1>
          <p className="final-copy">Semoga semesta selalu punya cara untuk menghadirkan hal-hal baik dalam hidupmu. Tetap bersinar, tetap menjadi Wanda yang istimewa, dan jangan berhenti bermimpi.</p>
          <p className="signature">Happy Birthday, Wanda ♡</p>
          <button className="text-btn" onClick={() => setStage("cover")}>↺ Read again</button>
        </section>}
      </div>
      <footer>made with care · for {birthday.shortName} ♡</footer>
    </main>
  );
}
