/*
 * DATABASE NOTIFIKASI GAME BARU NEKOVAULT
 *
 * Cara pakai:
 * 1. Setiap kali menerbitkan game baru, tambahkan satu objek.
 * 2. Cukup isi id, title, dan folder.
 * 3. Jangan isi publishedAt untuk game baru. GitHub Actions akan mengisinya
 *    otomatis berdasarkan commit pertama yang menambahkan ID game tersebut,
 *    dikonversi ke zona WITA (+08:00), lalu menyimpan perubahan ke file ini.
 * 4. Jika ada publishedAt yang kosong dari entri lama, jalankan workflow
 *    manual (Actions > NekoVault Publish Games > Run workflow) untuk mengisinya.
 * 5. folder harus sama dengan folder game yang ada di gameList.
 * 6. publishedAt yang sudah terisi tidak akan ditimpa.
 *
 * Contoh game baru:
 * {
 *     id: "update-2026-11-17-nama-game",
 *     title: "Nama Game",
 *     folder: "renpy/nama-game/"
 * }
 */

window.NEKO_NOTIFICATIONS = [
    {
        "id": "update-2026-12-30-isekai-paradise",
        "title": "Isekai Paradise V.1.0",
        "folder": "renpy/isekaiparadise",
        "publishedAt": "2026-12-30T16:07:48.000+08:00"
    },
    {
        "id": "update-2026-12-30-by-juctice-or-mercy",
        "title": "By Justice Or Mercy V.27",
        "folder": "renpy/byjusticeormercy",
        "publishedAt": "2026-12-30T16:07:48.000+08:00"
    },
    {
        "id": "update-2026-12-24-mafia-certificate",
        "title": "Mafia Certificate V.0.7.0",
        "folder": "renpy/mafiacerticate",
        "publishedAt": "2026-12-24T14:57:50.000+08:00"
    },
    {
        "id": "update-2026-12-24-him",
        "title": "HIM V.0.5.1",
        "folder": "renpy/him",
        "publishedAt": "2026-12-24T14:57:50.000+08:00"
    },
    {
        "id": "update-2026-12-24-life-as-an-innocent-waitress",
        "title": "Life As An Innocent Waitress V.0.6.2",
        "folder": "renpy/mafiacerticate",
        "publishedAt": "2026-12-24T14:57:50.000+08:00"
    },
    {
        "id": "update-2026-12-21-growing-thing-up",
        "title": "Growing Things Up",
        "folder": "renpy/growingthingsup",
        "publishedAt": "2026-12-21T16:36:11.000+08:00"
    },
    {
        "id": "update-2026-12-21-distortium",
        "title": "Distortium V.0.4.0",
        "folder": "renpy/distortium",
        "publishedAt": "2026-12-21T16:36:11.000+08:00"
    },
    {
        "id": "update-2026-12-21-jujutsu-trainer",
        "title": "Jujutsu Trainer V.0.034",
        "folder": "renpy/jujutsutrainer",
        "publishedAt": "2026-12-21T16:36:11.000+08:00"
    },
    {
        "id": "update-2026-12-21-gyaru-netorip",
        "title": "Gyaru Netorip",
        "folder": "rpgm/gyarunetorip",
        "publishedAt": "2026-12-21T16:36:11.000+08:00"
    },
    {
        "id": "update-2026-12-21-driven-by-desire",
        "title": "Driven By Desire V.0.6.0",
        "folder": "renpy/drivenby",
        "publishedAt": "2026-12-21T16:36:11.000+08:00"
    },
    {
        "id": "update-2026-12-14-project-spes",
        "title": "Project S.P.E.S V.18",
        "folder": "renpy/projectspes",
        "publishedAt": "2026-12-14T14:29:31.000+08:00"
    },
    {
        "id": "update-2026-12-14-ava-velanox",
        "title": "AVA Velanox V.1.7",
        "folder": "renpy/avavelanox",
        "publishedAt": "2026-12-14T14:29:31.000+08:00"
    },
    {
        "id": "update-2026-12-14-milf-for-her",
        "title": "Milf For Her V.0.4",
        "folder": "renpy/milfforher",
        "publishedAt": "2026-12-14T14:29:31.000+08:00"
    },
    {
        "id": "update-2026-12-14-echoes-of-2990",
        "title": "ECHOES Of 2990 Ch.3 - 0.3",
        "folder": "renpy/echoesoff2990",
        "publishedAt": "2026-12-14T14:29:31.000+08:00"
    },
    {
        "id": "update-2026-12-14-confess-to-me",
        "title": "Confess To Me V.U1",
        "folder": "renpy/confesstome",
        "publishedAt": "2026-12-14T14:29:31.000+08:00"
    },
    {
        "id": "update-2026-12-14-stuck-in-my-game",
        "title": "Stuck In My Game V.13",
        "folder": "renpy/stuckgame",
        "publishedAt": "2026-12-14T14:29:31.000+08:00"
    },
    {
        "id": "update-2026-12-07-indifferent-to-stride",
        "title": "Indifferent To Srtide",
        "folder": "renpy/indifferenttostride",
        "publishedAt": "2026-12-07T16:12:54.000+08:00"
    },
    {
        "id": "update-2026-12-07-sorcerer-slayer",
        "title": "Sorcerer Slaye 0.20",
        "folder": "renpy/sorcererslayer",
        "publishedAt": "2026-12-07T16:12:54.000+08:00"
    },
    {
        "id": "update-2026-12-07-forbidden-thoughts",
        "title": "Forbidden Thoughts Ch2-Up7",
        "folder": "renpy/forbiddenthoughts",
        "publishedAt": "2026-12-07T16:12:54.000+08:00"
    },
    {
        "id": "update-2026-12-07-my-happy-life",
        "title": "My Happy Life Versi Android",
        "folder": "rpgm/myhappylife",
        "publishedAt": "2026-12-07T16:12:54.000+08:00"
    },
    {
        "id": "update-2026-12-07-thr-last-order",
        "title": "The Last Order 0.6",
        "folder": "renpy/thelastorder",
        "publishedAt": "2026-12-07T16:12:54.000+08:00"
    },
    {
        "id": "update-2026-12-07-my-best-deal",
        "title": "My Best Deal 0.4.9",
        "folder": "renpy/mybestdeal",
        "publishedAt": "2026-12-07T16:12:54.000+08:00"
    },
    {
        "id": "update-2026-12-03-bluehole-project",
        "title": "Bluehole Project v0.9",
        "folder": "renpy/blueholeproject",
        "publishedAt": "2026-12-03T14:43:18.000+08:00"
    },
    {
        "id": "update-2026-12-03-confined-and-horny",
        "title": "Confined And Horny v0.30.3",
        "folder": "renpy/confinedandhorny",
        "publishedAt": "2026-12-03T14:43:18.000+08:00"
    },
    {
        "id": "update-2026-12-03-goodbye-eternity",
        "title": "Goodbye Eternity v0.15.1",
        "folder": "renpy/goodbyeternity",
        "publishedAt": "2026-12-03T14:43:18.000+08:00"
    },
    {
        "id": "update-2026-11-30-the-nexus",
        "title": "The Nexus",
        "folder": "renpy/thenexus",
        "publishedAt": "2026-11-30T15:50:53.091+08:00"
    },
    {
        "id": "update-2026-11-30-twisted-memories",
        "title": "Twisted Memories",
        "folder": "renpy/twistedmemoris",
        "publishedAt": "2026-11-30T15:50:53.091+08:00"
    },
    {
        "id": "update-2026-11-30-lust-village",
        "title": "Lust Village",
        "folder": "renpy/lustvillage",
        "publishedAt": "2026-11-30T15:50:53.091+08:00"
    },
    {
        "id": "update-2026-11-30-myth-of-slayer",
        "title": "Myth Of Slayer",
        "folder": "renpy/mos",
        "publishedAt": "2026-11-30T15:50:53.091+08:00"
    },
    {
        "id": "update-2026-11-26-shattered-mind",
        "title": "Shattered Mind V.30 Beta",
        "folder": "renpy/shatteredminds",
        "publishedAt": "2026-11-26T12:00:00+08:00"
    },
    {
        "id": "update-2026-11-26-re-even",
        "title": "RE Even v.0.3.3",
        "folder": "renpy/re-even",
        "publishedAt": "2026-11-26T12:00:00+08:00"
    },
    {
        "id": "update-2026-11-26-k-tycon",
        "title": "K-Tycoon v.0.2 Beta",
        "folder": "renpy/k-tycon",
        "publishedAt": "2026-11-26T12:00:00+08:00"
    },
    {
        "id": "update-2026-11-22-finding-mia",
        "title": "Finding Mia",
        "folder": "renpy/findingmia",
        "publishedAt": "2026-11-22T12:00:00+08:00"
    },
    {
        "id": "update-2026-11-22-my-bully-is-my-lover",
        "title": "My Bully Is My Lover",
        "folder": "renpy/mbml",
        "publishedAt": "2026-11-22T12:00:00+08:00"
    },
    {
        "id": "update-2026-11-22-f60-colliction",
        "title": "F60 COLLICTION",
        "folder": "renpy/f60collection",
        "publishedAt": "2026-11-22T12:00:00+08:00"
    },
    {
        "id": "update-2026-11-22-oppai-odessey",
        "title": "Oppai Odessey",
        "folder": "renpy/oppaiodyssey",
        "publishedAt": "2026-11-22T12:00:00+08:00"
    },
    {
        "id": "update-2026-11-22-fates-collide",
        "title": "Fates Collide Tersedia Versi Android",
        "folder": "renpy/fatescollide",
        "publishedAt": "2026-11-22T12:00:00+08:00"
    },
    {
        "id": "update-2026-11-22-life-gate",
        "title": "Life's Gate",
        "folder": "renpy/lifegate",
        "publishedAt": "2026-11-22T12:00:00+08:00"
    },
    {
        "id": "update-2026-11-22-toxicity",
        "title": "Toxicity",
        "folder": "renpy/toxicity",
        "publishedAt": "2026-11-22T12:00:00+08:00"
    },
    {
        "id": "update-2026-11-17-companion-of-darkness",
        "title": "Companion Of Darkness V.S2-Ch13",
        "folder": "renpy/companion2",
        "publishedAt": "2026-11-17T12:00:00+08:00"
    },
    {
        "id": "update-2026-11-17-desert-stalker",
        "title": "Desert Stalker V.22 Beta",
        "folder": "renpy/desertstalker",
        "publishedAt": "2026-11-17T12:00:00+08:00"
    },
    {
        "id": "update-2026-11-17-isekai-chan",
        "title": "Isekai Chan V.0.3.5",
        "folder": "renpy/isekaichan",
        "publishedAt": "2026-11-17T12:00:00+08:00"
    },
    {
        "id": "update-2026-11-16-my-happy-life",
        "title": "My Happy Life",
        "folder": "rpgm/myhappylife",
        "publishedAt": "2026-11-16T12:00:00+08:00"
    },
    {
        "id": "update-2026-11-16-dropout-saga",
        "title": "DropOut Saga",
        "folder": "renpy/dropoutsaga",
        "publishedAt": "2026-11-16T12:00:00+08:00"
    },
    {
        "id": "update-2026-11-16-Absolute-dominantion",
        "title": "Absolute Domination",
        "folder": "renpy/absolutedomination",
        "publishedAt": "2026-11-16T12:00:00+08:00"
    },
    {
        "id": "update-2026-11-11-good-luke",
        "title": "Good Luke +18 The Game",
        "folder": "renpy/goodluke/",
        "publishedAt": "2026-11-11T16:24:01.000+08:00"
    },
    {
        "id": "update-2026-11-11-a-simple",
        "title": "A Simple Life With My Unobtrusive Sister",
        "folder": "rpgm/asimple/",
        "publishedAt": "2026-11-11T16:24:01.000+08:00"
    },
    {
        "id": "update-2026-11-11-realm-invader",
        "title": "Realm Invader",
        "folder": "renpy/realminvader/",
        "publishedAt": "2026-11-11T16:24:01.000+08:00"
    },
    {
        "id": "update-2026-11-11-how-to-raise",
        "title": "How To Raise Happy Harem",
        "folder": "renpy/happyharem/",
        "publishedAt": "2026-11-11T16:24:01.000+08:00"
    },
    {
        "id": "update-2026-11-11-fates-collide",
        "title": "Fates Collide",
        "folder": "renpy/fatescollide/",
        "publishedAt": "2026-11-11T16:24:01.000+08:00"
    },
    {
        "id": "update-2026-11-11-the-moon-club",
        "title": "The Moon Club",
        "folder": "renpy/themoonclub/",
        "publishedAt": "2026-11-11T16:24:01.000+08:00"
    },
    {
        "id": "update-2026-11-05-echoes-the-lies-we-tell-ourselves",
        "title": "Echoes: The Lies We Tell Ourselves",
        "folder": "renpy/echoes/",
        "publishedAt": "2026-11-05T14:16:30.000+08:00"
    },
    {
        "id": "update-2026-11-05-fate-wont-separate-us",
        "title": "Fate Won't Separate Us",
        "folder": "renpy/fatwonseparate/",
        "publishedAt": "2026-11-05T14:16:30.000+08:00"
    },
    {
        "id": "update-2026-11-05-shadows-of-absence",
        "title": "Shadows Of Absence",
        "folder": "renpy/shadowofabsence/",
        "publishedAt": "2026-11-05T14:16:30.000+08:00"
    },
    {
        "id": "update-2026-11-02-double-perception",
        "title": "Double Perception",
        "folder": "renpy/doubleperception/",
        "publishedAt": "2026-11-02T14:30:00+08:00"
    },
    {
        "id": "update-2026-11-02-whisper-of-desire",
        "title": "Whispers of Desire: Misaki's Path",
        "folder": "renpy/whisperofdesire/",
        "publishedAt": "2026-11-02T14:30:00+08:00"
    },
    {
        "id": "update-2026-10-29-ethereal-threads",
        "title": "Ethereal Threads",
        "folder": "renpy/etherealthreads/",
        "publishedAt": "2026-10-29T15:00:00+08:00"
    },
    {
        "id": "update-2026-10-29-between-humanity",
        "title": "Between Humanity",
        "folder": "renpy/betweenhumanity/",
        "publishedAt": "2026-10-29T15:00:00+08:00"
    },
    {
        "id": "update-2026-10-29-succubus-kingdom",
        "title": "Succubus Kingdom",
        "folder": "renpy/succubuskingdom/",
        "publishedAt": "2026-10-29T15:00:00+08:00"
    },
    {
        "id": "update-2026-10-29-forbidden-thoughts",
        "title": "Forbidden Thoughts",
        "folder": "renpy/forbiddenthoughts/",
        "publishedAt": "2026-10-29T15:00:00+08:00"
    }
];
