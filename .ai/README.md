# Memahami Agentic Engineering (Agentic Concepts Primer)

Selamat datang di lapisan pengetahuan (`knowledge layer`) dari boilerplate ini.
Dokumen ini adalah **pengantar ramah-pemula** untuk lima konsep inti agentic
engineering: **Rules, Skills, MCP, Prompts, dan Evals**. Tujuannya supaya kamu —
seorang developer backend/frontend yang baru masuk ke dunia AI engineering —
paham *apa* setiap konsep itu, *kapan* dipakai, dan *di mana* ia tinggal di
dalam boilerplate ini.

> Catatan bahasa: penjelasan naratif ditulis dalam Bahasa Indonesia agar lebih
> mudah dipahami, tetapi **semua nama direktori, nama file, dan Traceable ID
> tetap dalam Bahasa Inggris** (misalnya `.ai/rules/`, `SKILL.md`, `BR-001`).
> Jangan menerjemahkan nama-nama struktural ini.

Semua konsep di sini bersifat **tool-agnostic** (tidak terikat pada satu alat AI
tertentu). Hal-hal yang spesifik untuk Codex, Claude, atau Gemini hanya ada di
file entrypoint di root: [`../AGENTS.md`](../AGENTS.md),
[`../CLAUDE.md`](../CLAUDE.md), dan [`../GEMINI.md`](../GEMINI.md).

---

## Gambaran Singkat

Bayangkan sebuah agent AI seperti seorang anggota tim baru yang sangat cepat
belajar. Supaya ia bekerja dengan benar, ia butuh:

- **Rules** — aturan main yang harus selalu dipatuhi.
- **Skills** — prosedur terstruktur untuk tugas yang berulang.
- **MCP** — cara agent mengakses konteks dan tool dari luar.
- **Prompts** — instruksi awal untuk memulai setiap tahap.
- **Evals** — rubrik untuk menilai mutu hasil kerja.

Mari kita bahas satu per satu.

---

## Rules — Aturan yang Selalu Berlaku

**Apa itu:** Rules adalah batasan (`constraints`) permanen yang harus dipatuhi
agent di setiap tugas. Rules tidak menjelaskan *cara* melakukan satu tugas;
Rules menjelaskan *batas-batas* yang tidak boleh dilanggar — prinsip rekayasa,
konvensi stack, dan standar produksi.

**Kapan dipakai:** Rules dimuat sebagai konteks persisten di awal sesi dan tetap
berlaku selama agent bekerja. Misalnya: "setiap endpoint harus memvalidasi
input", atau "jangan menaruh logika bisnis di controller".

**Direktori:** [`rules/`](rules/)

**Contoh penggunaan:**

> Sebelum menulis kode backend, agent membaca
> [`rules/springboot-rules.md`](rules/springboot-rules.md). Salah satu
> constraint di sana menyatakan bahwa akses database harus melalui lapisan
> repository (Spring Data JPA), bukan langsung dari controller. Agent kemudian
> menyusun kode sesuai batasan itu.

Setiap file Rule memiliki header **Scope / Lifecycle stages / Constraints**, dan
setiap constraint ditulis sebagai pernyataan yang **bisa diperiksa**
(`verifiable`), bukan preferensi yang kabur.

---

## Skills — Prosedur untuk Tugas Berulang

**Apa itu:** Skill adalah paket kemampuan mandiri (`self-contained`) untuk satu
tugas lifecycle yang berulang, misalnya membuat PRD atau melakukan code review.
Setiap skill punya file `SKILL.md` yang berisi tujuan, input, output, tipe
Traceable ID yang dikonsumsi/diproduksi, prompt & eval terkait, dan prosedur
langkah demi langkah.

**Kapan dipakai:** Saat kamu ingin agent melakukan tugas standar dengan cara
yang konsisten dan dapat diulang, tanpa harus menjelaskan ulang prosedurnya
setiap kali.

**Direktori:** [`skills/`](skills/) (setiap skill punya subdirektori dengan satu
`SKILL.md`)

**Contoh penggunaan:**

> Pada tahap Product Definition, agent menjalankan skill
> `prd-generator`. `SKILL.md` skill itu menyatakan: konsumsi `BR`, hasilkan
> `PRD`, gunakan prompt `02-prd.md` dan eval `requirement-quality-rubric.md`.
> Agent mengikuti prosedur tersebut dan mencatat ID `PRD` baru ke
> [`../docs/traceability/requirements.yml`](../docs/traceability/requirements.yml).

---

## MCP (Model Context Protocol) — Jembatan ke Konteks & Tool Eksternal

**Apa itu:** MCP adalah singkatan dari **Model Context Protocol**. Ia adalah
sebuah **protokol terbuka dan terstandar** yang memungkinkan sebuah agent AI
terhubung ke sumber konteks dan tool di luar dirinya — misalnya database,
sistem file, API internal, sistem issue-tracker, atau dokumentasi perusahaan.
Anggap MCP seperti "port USB" universal: alih-alih membuat integrasi khusus
untuk setiap sumber data, agent cukup bicara satu protokol yang sama.

**Bagaimana agent memakai MCP:** Sebuah **MCP server** mengekspos dua hal utama
kepada agent:

1. **Resources (konteks)** — data yang bisa dibaca agent, misalnya isi sebuah
   tabel, dokumen, atau file konfigurasi.
2. **Tools (aksi)** — fungsi yang bisa dipanggil agent untuk *melakukan*
   sesuatu, misalnya menjalankan query, memanggil API, atau membuat tiket.

Alur kerjanya secara sederhana:

> 1. Agent (sebagai *MCP client*) terhubung ke satu atau lebih *MCP server*.
> 2. Agent menanyakan tool dan resource apa yang tersedia.
> 3. Saat butuh data atau aksi di luar konteksnya, agent memanggil tool/resource
>    MCP yang sesuai, lalu memakai hasilnya untuk melanjutkan pekerjaan.

**Kapan dipakai:** Saat agent butuh informasi atau kemampuan yang **tidak ada**
di dalam repository ini — misalnya membaca skema database nyata, mengambil tiket
dari issue tracker, atau memanggil API internal. Berbeda dengan Rules/Skills/
Prompts yang merupakan file di dalam boilerplate, MCP adalah **mekanisme koneksi
runtime** ke dunia luar.

**Direktori:** MCP tidak punya direktori file di dalam boilerplate ini karena ia
adalah protokol koneksi, bukan dokumen. Konfigurasi MCP yang spesifik per alat
didokumentasikan di file entrypoint ([`../AGENTS.md`](../AGENTS.md),
[`../CLAUDE.md`](../CLAUDE.md), [`../GEMINI.md`](../GEMINI.md)).

**Contoh penggunaan:**

> Saat menjalankan skill `db-review`, agent memakai MCP server database untuk
> membaca skema tabel `users` yang sebenarnya (resource), lalu membandingkannya
> dengan desain di [`../docs/09-db-design.md`](../docs/09-db-design.md). Tanpa
> MCP, agent hanya bisa menebak dari dokumen; dengan MCP, agent melihat keadaan
> nyata.

---

## Prompts — Instruksi Awal per Tahap

**Apa itu:** Prompt adalah template instruksi siap-pakai yang terikat pada satu
tahap lifecycle. Prefiks angka pada nama file mencerminkan urutan lifecycle
(`01` → `06`). Setiap prompt menyatakan tahap, input yang diharapkan, dan
artefak output beserta tipe Traceable ID-nya.

**Kapan dipakai:** Saat memulai sebuah tahap lifecycle, kamu memberi prompt yang
sesuai kepada agent sebagai titik mulai yang konsisten.

**Direktori:** [`prompts/`](prompts/)

**Contoh penggunaan:**

> Untuk memulai tahap discovery, kamu memberi
> [`prompts/01-discovery.md`](prompts/01-discovery.md). Prompt itu meminta agent
> menghasilkan `BR` dan mencatatnya ke
> [`../docs/traceability/requirements.yml`](../docs/traceability/requirements.yml).

---

## Evals — Rubrik Penilaian Mutu

**Apa itu:** Eval adalah rubrik (`scoring rubric`) untuk menilai kualitas sebuah
artefak. Setiap rubrik mendaftar kriteria bernama, skala penilaian yang jelas,
serta tipe artefak/Traceable ID yang dinilai.

**Kapan dipakai:** Setelah sebuah artefak dibuat, kamu (atau agent reviewer)
memberi skor memakai rubrik yang relevan untuk memastikan mutu sebelum lanjut ke
tahap berikutnya.

**Direktori:** [`evals/`](evals/)

**Contoh penggunaan:**

> Setelah user stories ditulis, agent menilai mutunya memakai
> [`evals/requirement-quality-rubric.md`](evals/requirement-quality-rubric.md),
> yang antara lain memeriksa kepatuhan pola EARS dan testability dari setiap
> acceptance criteria.

---

## Peta Konsep → Direktori (Concept → Directory map)

| Konsep | Apa fungsinya | Direktori / Lokasi |
|--------|---------------|--------------------|
| **Rules** | Batasan permanen yang harus dipatuhi agent | [`rules/`](rules/) |
| **Skills** | Prosedur terstruktur untuk tugas berulang | [`skills/`](skills/) |
| **MCP** | Protokol koneksi ke konteks & tool eksternal (runtime) | Tidak berupa direktori; dikonfigurasi di entrypoint ([`../AGENTS.md`](../AGENTS.md), [`../CLAUDE.md`](../CLAUDE.md), [`../GEMINI.md`](../GEMINI.md)) |
| **Prompts** | Instruksi awal per tahap lifecycle | [`prompts/`](prompts/) |
| **Evals** | Rubrik penilaian mutu artefak | [`evals/`](evals/) |
| **Agent Definitions** | 5 peran agent dan hand-off-nya | [`agents.md`](agents.md) |

---

## Langkah Selanjutnya

- Baca [`agents.md`](agents.md) untuk memahami 5 peran agent dan siapa memiliki
  artefak apa.
- Pahami skema Traceable ID di
  [`../docs/traceability/id-scheme.md`](../docs/traceability/id-scheme.md).
- Mulai lifecycle dari [`prompts/01-discovery.md`](prompts/01-discovery.md).
