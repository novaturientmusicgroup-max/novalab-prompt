export const T = {
  bg: '#0d0b08', surface: '#151209', card: '#1a1710',
  border: '#2c2519', borderHi: '#6b4f1a',
  gold: '#c9a227', goldLt: '#e2c060', goldDk: '#7a5e18',
  sand: '#d4b896', sandDk: '#8a6a48', dim: '#4a3a22',
  text: '#ecdec6', textMid: '#9a7a52', textDim: '#5a4430',
  green: '#6aaa7a', teal: '#4a9898', red: '#b85040',
}

export interface Target {
  id: string; name: string; emoji: string; color: string;
  tagline: string; tempoDelta: number; instruments: string[];
  vocal: string; advanced: { style: number; audio: number; weird: number };
  build: (tempo: number, vocal: string, convert: string) => string;
}
export interface GenreData { label: string; desc: string; targets: Target[] }

export const ENGINE: Record<string, GenreData> = {
  ballad: {
    label: '🎹 Ballad / Piano Ballad', desc: 'Piano chủ đạo, nhịp chậm, cảm xúc sâu',
    targets: [
      {
        id:'b_rb', name:'Pop R&B / Neo-Soul', emoji:'🌙', color:T.gold,
        tagline:'Late-night urban — sang, mượt, buồn mà thời thượng', tempoDelta:+18,
        instruments:['Warm Rhodes','Neo-soul guitar','808 sub-bass','R&B drums','Ambient pad'],
        vocal:'Smooth, breathy, soulful — R&B phrasing, light ad-libs',
        advanced:{style:72,audio:62,weird:20},
        build:(t,vc,cv)=>`Vietnamese Modern Pop R&B / Neo-Soul, ${t} BPM, laid-back syncopated groove.${cv}
Keep exact melody, lyric order & phrasing. ${vc}

Instrumentation: Warm Rhodes (maj7/9/11), clean neo-soul electric guitar, deep 808 sub-bass sidechained to kick, R&B drums (kick + rimshot + triplet hi-hats), airy ambient pads. No orchestral strings.

Vocal: smooth, breathy, soulful; modern R&B phrasing, gentle slides, light ad-libs at phrase endings; no robotic tuning. Minimal backing — only short echoes or ad-libs for depth.

Structure: Verse (minimal Rhodes) → Pre (bass enters) → Chorus (full groove + wide pads) → Bridge → Final Chorus.

Mix: low-cut 80 Hz, high-cut 12.5 kHz, +2.5 kHz vocal clarity; plate reverb 2.4 s (28%); comp 2:1; −14 LUFS; stereo wide, vocal centered.
Mood: late-night urban heartbreak — stylish, dignified.`
      },
      {
        id:'b_amb', name:'Pop Ambient / Healing', emoji:'🌿', color:T.green,
        tagline:'Chữa lành — không gian rộng, cinematic', tempoDelta:-5,
        instruments:['Felt piano','Ambient pads','Cello swells','Light guitar','Sub swell'],
        vocal:'Warm, breathy, intimate — storytelling gần mic',
        advanced:{style:80,audio:70,weird:15},
        build:(t,vc,cv)=>`Vietnamese Pop Ambient Ballad, ${t} BPM, free-flowing, emotional.${cv}
Keep exact melody, lyric order & phrasing. ${vc}

Instrumentation: Soft felt piano (main), lush ambient pads, warm cello swells, light acoustic guitar plucks, subtle sub-bass swell in chorus only. No drums in verse.

Vocal: warm, breathy, intimate; smooth legato, restrained vibrato; natural breathing; sincere. No backing layers except subtle doubles in final chorus.

Structure: Intro (solo piano 4 bars) → Verse → Pre (cello enters) → Chorus (full bloom) → Bridge → Final Chorus → Outro fade.

Mix: low-cut 80 Hz, high-cut 12.5 kHz, +2 kHz presence; hall reverb 3.2 s (35%); comp 2:1; −14 LUFS; stereo 115%.
Mood: quiet healing — like sitting by a window after rain.`
      },
      {
        id:'b_bossa', name:'Bossa / Jazz Chill', emoji:'☕', color:T.gold,
        tagline:'Sang trọng — nhún nhẹ, sax bridge, café late night', tempoDelta:+22,
        instruments:['Nylon guitar','Rhodes','Upright bass','Brushed drums','Sax (bridge)'],
        vocal:'Smooth, warm — bossa phrasing, ít luyến',
        advanced:{style:85,audio:75,weird:20},
        build:(t,vc,cv)=>`Vietnamese Pop R&B with Bossa Nova influence, ${t} BPM, 4/4 swing groove.${cv}
Keep exact melody & lyric order. ${vc}

Instrumentation: nylon acoustic guitar (bossa rhythm + fills), warm Rhodes piano, upright bass, brushed drum kit (snare brush + rim + hi-hat shuffle), ambient pad, short warm sax in bridge.

Vocal: smooth, slightly lazy bossa phrasing; light vibrato on long notes only.

Structure: Intro (nylon guitar 4-6 bars) → Verse → Pre → Chorus (full groove) → Sax Bridge (4 bars) → Final Chorus (key +2) → Outro.

Mix: low-cut 70 Hz, high-cut 12.5 kHz, +2.5 kHz; plate 2.5 s (28%); comp 2:1; analog warmth; −14 LUFS.
Mood: classy late-night café — romantic and nostalgic.`
      },
      {
        id:'b_valse', name:'Pop Indie / Valse', emoji:'🎸', color:T.sandDk,
        tagline:'Hoàng hôn Chang — piano + guitar, nhịp 3/4 hoài niệm', tempoDelta:+8,
        instruments:['Piano lead','Acoustic guitar (3/4)','Cello pad','Ambient pad'],
        vocal:'Gen Z indie — mộc, ấm, Thịnh Suy style',
        advanced:{style:85,audio:75,weird:15},
        build:(t,vc,cv)=>`Vietnamese Pop Indie Ballad, 3/4 waltz feel, ${t} BPM, organic.${cv}
Keep exact melody & phrasing. ${vc}

Instrumentation: Piano lead (emotional arpeggios, 3/4 pulse), acoustic guitar (fingerpicked waltz rhythm), soft cello bass layer, ambient pad. No drums.

Vocal: gentle Gen Z tone, mid-high register, soft & natural, slightly breathy; intimate storytelling; honest and warm.

Mix: low-cut 80 Hz, +1.5 kHz presence; hall reverb 2.8 s (25%); comp 2:1; tape warmth +0.3 dB; −14 LUFS; 115%.
Mood: watching sunset, recalling someone once loved — melancholic yet peaceful.`
      },
      {
        id:'b_cinematic', name:'Cinematic / OST Ballad', emoji:'🎬', color:T.teal,
        tagline:'Điện ảnh — orchestral, cao trào như phim', tempoDelta:+5,
        instruments:['Grand piano','String ensemble','Cello solo','Cinematic pads','Soft timpani'],
        vocal:'Powerful — dynamic từ whisper đến controlled belt',
        advanced:{style:80,audio:60,weird:15},
        build:(t,vc,cv)=>`Vietnamese Cinematic Pop Ballad / Orchestral, ${t} BPM, expressive rubato.${cv}
Keep exact melody & lyric order. ${vc}

Instrumentation: Grand piano (emotional core), lush string ensemble (verse sparse → chorus full), cello lead in bridge, warm cinematic pads, soft timpani in final chorus. Long reverb tails and silence between phrases.

Vocal: wide dynamic range; intimate whisper in verse → controlled emotional power in chorus; add light choir harmonies in final chorus only.

Structure: Verse (piano + low strings) → Pre (swell) → Chorus (full orchestra) → Bridge (cello) → Final Chorus (key lift) → Outro (piano fade).

Mix: cinematic hall reverb 3.5 s (35%); wide stereo; vocal centered; −14 LUFS; true peak −1 dB.
Mood: grand emotional arc — the turning point of a film.`
      },
      {
        id:'b_piano_demo', name:'Emotional Piano Demo', emoji:'🎹', color:T.goldDk,
        tagline:'Thuần piano — vocal & cảm xúc thuần khiết, không hiệu ứng thừa', tempoDelta:0,
        instruments:['Solo piano only','No pads / drums / FX'],
        vocal:'Warm, breathy, intimate — tự nhiên như thu một mạch',
        advanced:{style:70,audio:80,weird:8},
        build:(t,vc,cv)=>`Vietnamese Emotional Piano Ballad Demo, ${t} BPM, free-flowing.${cv}
Keep exact melody, rhythm, phrasing, and lyric order. ${vc}

Instrumentation: Solo piano only — sparse notes, space between phrases; no pads, no bass, no drums, no FX.

Vocal: warm, soft, fragile, intimate; smooth legato, very light vibrato; natural breathing; emotional but restrained; no stacking, no harmonies, no robotic tuning. Close-mic feel.

Structure: Verse (sparse piano) → Chorus (slightly fuller piano, still gentle) → Bridge → Final Chorus → Outro (piano fade naturally).

Mix: low-cut 80 Hz; gentle +2 kHz presence; light hall reverb 2.2–2.5 s (20%); soft compression; wide dynamics; −14 LUFS.
Mood: quiet loneliness — like singing alone in an empty room.`
      },
      {
        id:'b_house', name:'Melodic House / Sad Dance', emoji:'💥', color:T.red,
        tagline:'Phái sinh — bass mạnh, sad dance, TikTok bùng nổ', tempoDelta:+56,
        instruments:['Sidechained bass','Supersaw synths','House drums','Piano breakdown','Vocal chops'],
        vocal:'Emotional but club-ready — vocal chops ở drop',
        advanced:{style:75,audio:65,weird:22},
        build:(t,vc,cv)=>`Vietnamese Melodic House / Bass House Remix, ${t} BPM, driving 4/4 groove.${cv}
Keep original melody & lyric order. ${vc}

Core Sound: deep plucky slap bass (heavy sidechained to kick), dark atmospheric pads, crisp house drums (punchy kick + tight clap + swing hats), subtle piano in breakdown, airy vocal chops in drop.

Structure: Intro (filtered piano) → Verse (sub pulse) → Build (snare roll) → Drop/Chorus (heavy kick, emotional topline clear) → Breakdown (piano + pad) → Final Drop.

Mix: heavy sidechain (kick↔bass), low-cut 30 Hz, +2.5 kHz vocal clarity, wide stereo synths, −9 LUFS, true peak −1 dB.
Avoid: Vinahouse, big-room festival, cheesy supersaws.
Mood: crying in the club — heartbreak on the dancefloor.`
      },
    ]
  },
  rb: {
    label: '🎤 R&B / Soul / Trapsoul', desc: 'Groove đô thị, cảm xúc sâu, đêm khuya',
    targets: [
      {
        id:'r_jazz', name:'Jazz Soul / Lounge', emoji:'🎷', color:T.gold,
        tagline:'Sang — phòng trà 5 sao, deep soul, sax fills', tempoDelta:-8,
        instruments:['Grand piano','Upright bass','Brushed drums','Tenor sax','Muted guitar'],
        vocal:'Silky, luxurious — jazz phrasing, refined ad-libs',
        advanced:{style:75,audio:62,weird:18},
        build:(t,vc,cv)=>`Vietnamese Jazz Soul / Luxury Ballad, ${t} BPM, organic jazz groove.${cv}
Keep exact melody & lyric order. ${vc}

Instrumentation: warm grand piano (maj7/9), soft walking upright bass, brushed jazz drums, muted jazz guitar (7th/9th), expressive tenor sax fills (short, tasteful). Subtle string pad in final chorus only.

Vocal: silky, luxurious; controlled vibrato, smooth legato; dynamic lift in chorus; refined ad-libs at line endings only.

Mix: warm analog tone; natural room reverb; vocal-forward; −14 LUFS.
Mood: luxury late-night lounge — sophisticated and dignified.`
      },
      {
        id:'r_trap', name:'R&B x Trapsoul', emoji:'🌙', color:T.sandDk,
        tagline:'Ma mị — 808 deep, vocal mượt ướt át, Maybae/Sabirie style', tempoDelta:0,
        instruments:['Deep 808 bass','Trap drums','Rhodes chords','Ambient pad','Airy synth pluck'],
        vocal:'Smooth, breathy, sensual — Maybae style, bè đắt ở key phrases',
        advanced:{style:82,audio:70,weird:22},
        build:(t,vc,cv)=>`Vietnamese R&B x Trapsoul, ${t} BPM, laid-back late-night groove.${cv}
Keep exact melody, lyric order & phrasing. ${vc}

Instrumentation: deep 808 bass, tight trap drums (kick + snare + hi-hat rolls), Rhodes chords, ambient pad, airy synth pluck; sidechain on pad for breathing space. Slightly detuned pad for atmospheric haze.

Vocal: ultra-smooth, clean, warm & wet tone; silky breath; close-mic intimacy; minimal harmonies — only short echoes on KEY phrases. Every phrase glides naturally.

Mix: low-cut 80 Hz, high-cut 13 kHz, +2.5–3 kHz; short plate 1.5 s + hall 2.8 s (30%); comp 2:1 soft; −14 LUFS; wide stereo, vocal front & silky.
Mood: late-night R&B — seductive, smooth, magnetic.`
      },
      {
        id:'r_dark', name:'Dark R&B / Alt Pop', emoji:'🖤', color:T.dim,
        tagline:'Ma mị tối — moody, cinematic, haunting atmosphere', tempoDelta:-5,
        instruments:['Dark detuned piano','Moody synth pads','Slow R&B drums','Ethereal guitar','Sub swells'],
        vocal:'Breathy, emotive — laid-back flow, haunting harmonies',
        advanced:{style:80,audio:65,weird:22},
        build:(t,vc,cv)=>`Vietnamese Dark R&B / Alternative Pop, ${t} BPM, heavy swung groove.${cv}
Keep exact melody & lyric order. ${vc}

Core Sound: dark detuned piano (slightly off-tune), moody synth pads, slow-burning drums (deep kick, crisp snare, loose hats), ethereal guitar layers, sub-bass swells. Energy low–mid, controlled tension. No ballad strings, no bright piano, no EDM.

Vocal: breathy, emotive, close-mic; laid-back flow; harmonies only in chorus.

Mix: intimate dry vocals vs wide atmospheric instruments; deep sub warmth; −13 LUFS; cinematic depth.
Mood: quiet heartbreak in the dark — sophisticated, not dramatic.`
      },
      {
        id:'r_slowjam', name:'Pop R&B Slow Jam ★', emoji:'🔥', color:T.gold,
        tagline:'Preset đang chạy tốt — Style 72 / Audio 62 / Weird 20', tempoDelta:+22,
        instruments:['Rhodes piano','808 sub-bass','R&B drums','Muted guitar','Synth pad'],
        vocal:'Smooth, confident — modern R&B phrasing, preset chuẩn',
        advanced:{style:72,audio:62,weird:20},
        build:(t,vc,cv)=>`Vietnamese Pop R&B / Slow Jam remake, ${t} BPM, steady laid-back R&B pocket.${cv}
Keep original melody, lyric order & phrasing. ${vc}

Instrumentation: Rhodes piano (main groove driver, jazz chords maj7/9/11), clean electric guitar riffs (muted, tasteful), sub-bass sidechained to kick (soft, controlled), light R&B drum kit (kick + rim + soft hat), ambient pad. No strings, no clutter.

Harmony: replace basic triads with extended jazz chords (maj7, m9, 11, 13), smooth voice-leading.
Rhythm: steady R&B pocket, slightly behind the beat.

Vocal: smooth, breathy; modern R&B phrasing; gentle slides; minimal backing — only subtle harmonies in key emotional phrases.

Mix: low-cut 80 Hz, high-cut 12 kHz, +2.5 kHz clarity; plate 2.4 s (25%); comp 2:1; −14 LUFS; TP −1 dB; stereo wide, vocal center.
Mood: late-night R&B, mature breakup, dignified letting go.`
      },
      {
        id:'r_soul_diva', name:'Soul Diva Cinematic', emoji:'✨', color:T.goldLt,
        tagline:'Stage energy — grand, dramatic, Oscar moment', tempoDelta:-5,
        instruments:['Grand piano (maj9)','Cinematic strings','Tenor sax fills','Orchestral percussion'],
        vocal:'Soul Diva — wide dynamic, controlled belt, gospel harmonies',
        advanced:{style:80,audio:60,weird:18},
        build:(t,vc,cv)=>`Vietnamese Cinematic Soul / Jazz Soul Ballad, ${t} BPM, expressive organic groove.${cv}
Keep exact melody & lyric order. ${vc}

Instrumentation: Grand piano (rich maj9/11 voicing), warm upright bass, brushed jazz drums building to fuller kit in final chorus, cinematic string ensemble gradually swelling, expressive tenor sax fills, soft orchestral percussion (timpani rolls in climax).

Vocal: powerful Soul Diva tone; wide dynamic range; silky low register, strong chest voice in chorus; controlled vibrato; tasteful gospel harmonies in final chorus; dramatic ad-libs in outro. No shouting.

Structure: Verse (intimate piano) → Pre (strings enter softly) → Chorus (full ensemble) → Bridge (tension) → Final Chorus (key lift + full swell) → Outro.

Mix: cinematic hall reverb 3–3.5 s; warm analog saturation; wide stereo strings; vocal dominant; −14 LUFS; TP −1 dB.
Mood: grand emotional arc — standing center stage under one spotlight.`
      },
    ]
  },
  pop: {
    label: '🎵 Pop / V-Pop hiện đại', desc: 'Radio-ready, Gen Z, tỏ tình đến dark pop',
    targets: [
      {
        id:'p_cute', name:'Pop Cute / Confession', emoji:'🌸', color:T.gold,
        tagline:'Tỏ tình dễ thương — sáng, youthful, nhún nhẹ', tempoDelta:+15,
        instruments:['Bright piano','Acoustic guitar','Light pop drums','Gentle bass','Pluck synths'],
        vocal:'Bright, smooth — youthful Gen Z confession tone',
        advanced:{style:80,audio:65,weird:12},
        build:(t,vc,cv)=>`Vietnamese Positive Pop × Chill R&B, ${t} BPM, cute confession vibe.${cv}
Keep exact melody & lyric order. ${vc}

Structure: Cute Intro (soft guitar plucks + Rhodes sparkles) → Verse (acoustic guitar + Rhodes loop, rim clicks) → Pre (soft sub, hat roll, shimmer) → Chorus (fuller kick + wide pads + shimmer guitar, uplifting) → Short Outro (guitar + pad fade).

Vocal: smooth bright tenor, warm and airy; natural slides, gentle vibrato; youthful, romantic, clean; no robotic artifacts.

Mix: low-cut 85 Hz, high-cut 13 kHz, +3 kHz vocal clarity; plate 2.2 s (20%); gentle comp 1.7:1; −14 LUFS; 125%.
Mood: sweet Gen Z love confession under sunlight.`
      },
      {
        id:'p_rb_bounce', name:'Pop Ambient × R&B Bounce', emoji:'⚡', color:T.teal,
        tagline:'Ambient verse → R&B chorus bùng nổ, nảy groove', tempoDelta:+10,
        instruments:['Ambient pads (intro/verse)','Soft piano','Rhodes','808 bass','R&B drums (chorus)'],
        vocal:'Warm smooth — emotional verse, bouncy chorus',
        advanced:{style:85,audio:70,weird:15},
        build:(t,vc,cv)=>`Vietnamese Pop Ambient × R&B, ${t} BPM.${cv}
Keep exact melody, timing, rhythm, and lyrics. No new melodies. ${vc}

Structure:
• Intro: soft ambient pads + emotional piano, wide and minimal.
• Verse: intimate piano + light ambient texture; no drums; warm space.
• Pre-Chorus: gentle build — soft sub layer, light hat ticks, rising pad shimmer.
• Chorus: energetic Pop R&B bounce — punchy kick, crisp snare, groovy hi-hats, warm sub bass, wide pop pads, subtle guitar/synth shimmer; modern, clean, uplifting.

Mix: low-cut 80 Hz, high-cut 12.8 kHz, +2.5 kHz clarity; hall 2.6 s (28%); comp 2:1; −14 LUFS; TP −1 dB.
Mood: cinematic verse → bright bouncy R&B chorus.`
      },
      {
        id:'p_city_pop', name:'City Pop / Retro Synth', emoji:'🌆', color:T.teal,
        tagline:'Hoài niệm neon — 80s Japanese city pop vibe', tempoDelta:+30,
        instruments:['Vintage analog synths','DX electric piano','Synth bass','Drum machine','Clean guitar'],
        vocal:'Smooth melodic — clear pop articulation, light doubling',
        advanced:{style:73,audio:60,weird:22},
        build:(t,vc,cv)=>`Vietnamese City Pop / Retro Synth-Pop, ${t} BPM, 4/4 retro groove.${cv}
Keep exact melody & lyric order. ${vc}

Instrumentation: vintage analog synth pads (Juno-style), DX electric piano, muted electric guitar (chorus effect), groovy synth bass, classic drum machine (tight kick, snappy snare, light hats), sparkling synth leads.

Vocal: clean, warm, melodic; smooth articulation; tight harmonic doubling in chorus; catchy phrasing matching synth groove.

Mix: bright retro-modern; wide stereo synths; punchy drum machine; vocal-forward; −14 LUFS.
Mood: neon-lit night drive — nostalgic, bittersweet but hopeful.`
      },
      {
        id:'p_dark', name:'Dark Pop / Funk Pop', emoji:'🔥', color:T.red,
        tagline:'Ma mị + groove — bùng nổ, cinematic, girl boss twist', tempoDelta:+20,
        instruments:['Funky bass groove','Tight drums','Electric guitar comp','Dark synth pad','Brass stabs'],
        vocal:'Confident, smooth — rhythmically expressive, empowering',
        advanced:{style:85,audio:70,weird:22},
        build:(t,vc,cv)=>`Vietnamese Dark Pop × Funk Pop, ${t} BPM.${cv}
Keep exact melody & lyric order. ${vc}

Arrangement:
• Verse: warm bass + soft rim + detuned pad + snap (whisper mood).
• Pre: clap + light synth pulse + vocal delay tail (anticipation).
• Chorus: full funk groove — tight drums, electric bass, pluck synths, wide stereo pad, shimmering synth wash.
• Drop: deep bassline + FX + vocal chop (half-time trap groove, deep reverb tail).
• Outro: ambient pad + vocal breath delay fade.

Mix: low-cut 60 Hz, high-cut 12 kHz, +2.5 kHz clarity; hall 3 s (35%); comp 2:1; −13 LUFS; 130%; TP −1 dB.
Mood: midnight confession — cinematic, empowering.`
      },
      {
        id:'p_healing', name:'Pop Healing / Relaxing Piano', emoji:'🌿', color:T.green,
        tagline:'Chữa lành — piano chủ đạo, ambient nhẹ, Spotify playlist', tempoDelta:-8,
        instruments:['Soft felt piano','Warm ambient pads','Subtle cello swells','Wind chimes'],
        vocal:'Breathy, whispering — healing & intimate, heavenly reverb',
        advanced:{style:68,audio:58,weird:12},
        build:(t,vc,cv)=>`Vietnamese Pop Ambient / Healing / New Age, ${t} BPM, free-flow.${cv}
Keep exact melody & lyric order. ${vc}

Instrumentation: soft felt piano (main), lush ambient pads, atmospheric drones, subtle nature ambience (soft wind, distant chimes). No drums, no aggressive elements.

Vocal: breathy, whispering, intimate; smooth legato; close-mic; heavenly shimmer reverb + long delays for floating atmosphere.

Mix: warm, soft, spacious; long hall reverb 3–4 s (35%); smooth high-end; −16 LUFS; 120%.
Mood: sunrise-after-rain — peaceful, releasing pain.`
      },
    ]
  },
  indie: {
    label: '🎸 Indie / Folk / Acoustic', desc: 'Mộc mạc, storytelling, guitar chủ đạo',
    targets: [
      {
        id:'i_ambient', name:'Pop Indie Ambient Premium', emoji:'🌲', color:T.green,
        tagline:'Cinematic mộc — guitar intro hoài niệm, cello chorus', tempoDelta:0,
        instruments:['Acoustic guitar solo intro','Piano fills','Cello swells','Ambient pad'],
        vocal:'Raw, intimate — Gen Z organic texture',
        advanced:{style:85,audio:75,weird:15},
        build:(t,vc,cv)=>`Vietnamese Pop Indie Ambient Ballad, ${t} BPM, 4/4, organic.${cv} ${vc}

Instrumentation: Solo acoustic guitar intro (4–8 bars) – warm, nostalgic tone, light reverb tail; after intro full arrangement enters softly. Acoustic guitar arpeggio (main), piano fills, ambient pad, soft cello & violin swells in chorus. No drums.

Vocal: warm Gen Z tone, soft & natural, slightly breathy; storytelling phrasing; smooth between sections.

Mix: low-cut 80 Hz, high-cut 12.5 kHz, +2.5 kHz; hall reverb 3.2 s (35%); comp 2:1; −14 LUFS; 115%; TP −1 dB.
Advanced EQ: cut 200 Hz (−2 dB), boost 3 kHz (+2.5 dB), air +1.5 dB @ 10 kHz.
Mood: recalling a past love under fading light.`
      },
      {
        id:'i_cpop', name:'C-Pop Folk / V-Pop Cover', emoji:'🌸', color:T.teal,
        tagline:'Cross-over — organic acoustics + Eastern guzheng texture', tempoDelta:0,
        instruments:['Fingerstyle acoustic guitar','Guzheng accents','Chamber strings','Soft piano','Warm sub'],
        vocal:'Intimate, expressive — melodic luyến láy, breathy but clear',
        advanced:{style:72,audio:65,weird:18},
        build:(t,vc,cv)=>`Pop Folk Melodic Cover, C-Pop to V-Pop crossover, ${t} BPM, 4/4.${cv}
Keep exact melody, harmony, and lyric structure. ${vc}

Sound identity: Contemporary Folk-Pop fusion, organic acoustic core with modern rhythmic precision, poetic & melancholic.

Instrumentation: crisp acoustic guitar fingerstyle (hero), subtle guzheng accents (light, decorative); wide chamber strings (legato swells); melodic piano fills; warm sub-bass gently sidechained; modern tight kick; soft percussive textures.

Vocal: intimate Vietnamese delivery, expressive melodic phrasing, controlled luyến láy, breathy but clear; no stacking.

Mix: vocal-forward, carved mid-range (2–4 kHz), wide stereo, long cinematic reverb tails (plate + hall); −14 LUFS, TP −1 dB.
Mood: sophisticated, clean, poetic — high-fidelity studio cover.`
      },
      {
        id:'i_ost', name:'Eastern OST / Cổ Phong', emoji:'🏮', color:T.red,
        tagline:'Cinematic Á Đông — phim Trung Hoa, bi thương, 7 kiếp luân hồi', tempoDelta:-10,
        instruments:['Grand piano','Guzheng / pipa plucks','Erhu strings','Deep ambient pad'],
        vocal:'Sorrowful, fragile — ancient Eastern emotional delivery',
        advanced:{style:90,audio:65,weird:18},
        build:(t,vc,cv)=>`Vietnamese cinematic OST ballad, Ancient Eastern / Chinese-inspired atmosphere, ${t} BPM, slow free-flowing.${cv}
Keep exact melody, rhythm, phrasing, and lyrics. ${vc}

Instrumentation: emotional piano as core, light guzheng/pipa plucks, bowed erhu-like strings, deep ambient pad. No modern drums (optional very soft cinematic pulse at climax only). Use long reverb tails and silence between phrases.

Chorus: tragic and cinematic — gentle harmonic swell, low strings enter softly, ambient textures widen; emotion from harmony, not volume.
Ending: fade into emptiness — solo piano + distant pad, long decay, unresolved feeling.

Mix: dark & airy; low-cut ~80 Hz; long hall reverb (~3.5–4 s); −14 LUFS.
Mood: tragic love, reincarnation, fate, ancient sorrow.`
      },
      {
        id:'i_lofi', name:'Lo-fi Soul / R&B Chill', emoji:'🌧️', color:T.sandDk,
        tagline:'Rain window — muted Rhodes, vinyl crackle, cozy night', tempoDelta:+8,
        instruments:['Muted Rhodes','Soft felt piano','Jazzy clean guitar','Lo-fi drums','Subtle vinyl crackle'],
        vocal:'Breathy, intimate — laid-back, healing outdoor chill',
        advanced:{style:70,audio:65,weird:18},
        build:(t,vc,cv)=>`Vietnamese Lo-fi Soul / R&B Ballad, ${t} BPM, relaxed behind-the-beat groove.${cv}
Keep exact melody & lyric order. ${vc}

Core Sound: muted Rhodes (hero), soft felt piano accents, warm sub-bass, jazzy clean guitar licks, mellow lo-fi drums (soft kick + brush snare + light shaker), subtle vinyl crackle ambience. No bright synths, no heavy builds.

Vocal: breathy, warm, mid-low register, intimate close-mic; smooth legato; minimal layering; emotional but restrained.

Mix: vocal-forward, warm rounded low-end, soft comp 2:1, plate 2.2 s (20%), tape saturation, −14 LUFS, cozy stereo.
Mood: healing alone while rain falls outside the window.`
      },
    ]
  },
  ambient: {
    label: '🎭 Ambient / Cinematic', desc: 'Sâu, OST, duet, cảm xúc điện ảnh',
    targets: [
      {
        id:'a_deep', name:'Pop Ambient Ballad (Deep)', emoji:'🌌', color:T.gold,
        tagline:'Suy thật suy — 3 tầng chorus, piano loop, outro lắng', tempoDelta:0,
        instruments:['Piano loop (main)','Ambient pad','Soft sub (chorus)','Guitar swells','Cello reprise'],
        vocal:'Warm airy — Gen Z Thịnh Suy x Madihu, no robotic',
        advanced:{style:85,audio:75,weird:20},
        build:(t,vc,cv)=>`Vietnamese Pop Ambient Ballad, ${t} BPM, 4/4.${cv}
Keep original melody, rhythm, phrasing, and lyrics from input demo. ${vc}

Instrumentation: piano loop (8-bar arpeggio theme) as emotional base, ambient pad, soft sub bass, distant guitar swells.
Add reverse reverb & shimmer FX before each chorus for cinematic lift.

Chorus layering:
• 1st chorus — minimal (piano + vocal).
• 2nd chorus — add pad + guitar harmonics.
• 3rd chorus — full ambient bloom (strings + wide stereo delay).
• Final chorus (outro) — deep reverb tail, slow fade like ending credits.

Include solo cello/piano reprise in outro.

Mix: low-cut 70 Hz, high-cut 12.5 kHz, +2.5 kHz; hall 3.5 s (35%); comp 2:1; −14 LUFS; 120%.
Mood: cinematic, nostalgic — like a love story remembered through fog.`
      },
      {
        id:'a_duet', name:'Pop Ambient Duet', emoji:'🎭', color:T.teal,
        tagline:'Song ca nam nữ — tách rõ từng đoạn, bè không ăn nhau', tempoDelta:0,
        instruments:['Solo piano (intro)','Ambient pads','Warm sub (chorus)','Distant guitar swells'],
        vocal:'Female soft + Male warm — clearly separated sections',
        advanced:{style:85,audio:72,weird:12},
        build:(t,vc,cv)=>`Vietnamese Ambient Ballad, duet format.${cv}
Keep original melody, rhythm, phrasing, and lyric order. No new melodies.

Female vocal: soft, airy, fragile, emotional; smooth legato, minimal vibrato; very human.
Male vocal: warm mid-tenor, calm, mature, restrained emotion; natural breaths.

Arrangement:
• Intro: solo piano only, very soft, reflective.
• Verse: piano + low ambient pad, dry and intimate.
• Chorus: ambient lift — wider pads, warm sub, gentle cinematic swell (no hard drums).
• Coda: piano + distant pad only, long reverb tails, very quiet.

Backing vocals: No stacked harmonies, no overlapping ad-libs; only very subtle single doubles, never masking lead.

Mix: low-cut 80 Hz, high-cut 12.5 kHz, +2–3 kHz vocal; hall ~3.5 s (coda); −14 LUFS.
Mood: quiet acceptance, deep reflection, soft emotional release.`
      },
      {
        id:'a_rb_soft', name:'Pop Ambient × Soft R&B', emoji:'🌊', color:T.green,
        tagline:'Ambient intro/verse → R&B groove switch ở chorus', tempoDelta:+10,
        instruments:['Soft Rhodes (verse)','Deep ambient pads','Warm sub','R&B kit (chorus)','Delay guitar'],
        vocal:'Warm mid-tenor — sexy, mượt, soft buildup',
        advanced:{style:82,audio:70,weird:15},
        build:(t,vc,cv)=>`Vietnamese Pop Ambient × Soft R&B ballad, ${t} BPM.${cv}
Keep exact original melody, tempo, rhythm, and phrasing. No new melodies. ${vc}

Male vocal: warm, smooth, soft-toned mid-tenor; breathy, gentle legato slides, subtle vibrato; cozy, emotional, non-robotic; soft lift in Pre and warm bloom in Chorus.

Structure:
• Verse: soft Rhodes + deep ambient pads + clean electric guitar delay; no drums; warm late-night atmosphere.
• Pre-Chorus: light rim click, soft sub swell, subtle hat pulse, rising pad shimmer; gentle tension.
• Chorus (R&B groove switch): groovy R&B drop — warm sub, soft punchy kick, crisp rim/snare, smooth hi-hat bounce; wide pads + guitar shimmer; rhythmic, modern, smooth.

Mix: low-cut 80 Hz; silky highs; plate 2.3 s; gentle comp; −14 LUFS; stereo wide.
Mood: late-night warm R&B — smooth rise → groove switch.`
      },
    ]
  },
}

export const GENRES = [
  {v:'ballad',l:'🎹 Ballad / Piano'},
  {v:'rb',l:'🎤 R&B / Soul'},
  {v:'pop',l:'🎵 Pop / V-Pop'},
  {v:'indie',l:'🎸 Indie / Folk'},
  {v:'ambient',l:'🎭 Ambient / Cinematic'},
]
export const VOCALS = [
  {v:'male',l:'Nam (Male)'},
  {v:'female',l:'Nữ (Female)'},
  {v:'duet',l:'Song ca (Duet)'},
]
export const VCONV: Record<string,string> = {
  'male-female':'Input: male vocal demo → transform to female vocal.',
  'male-duet':'Input: male vocal demo → expand to male/female duet (assign sections clearly).',
  'female-male':'Input: female vocal demo → transform to male vocal.',
  'female-duet':'Input: female vocal demo → expand to male/female duet.',
  'duet-male':'Input: duet demo → solo male vocal only.',
  'duet-female':'Input: duet demo → solo female vocal only.',
}
export const VDESC: Record<string,string> = {
  male:'Male mid-tenor, warm and smooth',
  female:'Female vocal, silky and breathy',
  duet:'Male & Female duet, clearly separated by section',
}
