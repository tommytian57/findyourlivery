// Curated catalog of well-known active special-livery aircraft.
//
// Special liveries aren't tagged in the public FlightRadar24 API — every
// site that lists them maintains a hand-curated registration list. This
// file is the source-of-truth for which tail numbers we recognise as
// "special".
//
// At runtime we fetch live flights at the user's chosen airport from FR24
// and look each registration up here. Any flight with a matching reg gets
// the SPECIAL LIVERY badge + livery name. Stale entries (repainted /
// retired aircraft) simply produce no match — the UI degrades gracefully.
//
// Suggested review cadence: quarterly. When a livery is repainted or an
// aircraft is retired, remove or replace its registration. New specials
// can be added by simply appending an entry.

export interface SpecialLivery {
  id: string;
  airline: string;
  liveryName: string;
  registration: string;
  notes?: string;
}

export const specialLiveries: SpecialLivery[] = [
  // ===================================================================
  // EAST ASIA
  // ===================================================================

  // --- EVA Air Hello Kitty fleet (Taiwan) -----------------------------
  // Per airlinegeeks (2023/2024) the active Hello Kitty fleet is:
  //   B-16207 A321-200  "Friendship Bows"
  //   B-16331 A330-300  "Bad Badtz-Maru Travel Fun"
  //   B-16332 A330-300  "Joyful Dream"
  //   B-16333 A330-300  "Celebration Flight"
  //   B-16722 B777-300ER "Shining Star"
  // (B-16703 retired and broken up Jan 2025.)
  { id: "eva-hk-friendship-bows", airline: "EVA Air", liveryName: "Hello Kitty Friendship Bows Jet", registration: "B-16207", notes: "Airbus A321-200" },
  { id: "eva-hk-bad-badtz-maru", airline: "EVA Air", liveryName: "Hello Kitty Bad Badtz-Maru Travel Fun", registration: "B-16331", notes: "Airbus A330-300" },
  { id: "eva-hk-joyful-dream", airline: "EVA Air", liveryName: "Hello Kitty Joyful Dream Jet", registration: "B-16332", notes: "Airbus A330-300" },
  { id: "eva-hk-celebration", airline: "EVA Air", liveryName: "Hello Kitty Celebration Flight", registration: "B-16333", notes: "Airbus A330-300" },
  { id: "eva-hk-shining-star", airline: "EVA Air", liveryName: "Hello Kitty Shining Star Jet", registration: "B-16722", notes: "Boeing 777-300ER" },

  // --- Japan Airlines (JAL) -------------------------------------------
  // (JA837J Doraemon Sky Jet removed — could not verify livery is currently
  // applied; JAL Doraemon campaigns have been short-lived in the past.)
  // (JA773J Myaku-Myaku Expo 2025 removed — could not verify.)
  { id: "jal-green-jet", airline: "Japan Airlines", liveryName: "JAL Green Jet (Sustainability)", registration: "JA03XJ", notes: "Airbus A350-900 — third A350, green logo for sustainability" },

  // --- ANA (All Nippon Airways) ---------------------------------------
  { id: "ana-eevee-jet", airline: "All Nippon Airways", liveryName: "Pokémon Eevee Jet NH", registration: "JA784A", notes: "Boeing 777-300ER — confirmed active" },
  { id: "ana-pikachu-jet-nh", airline: "All Nippon Airways", liveryName: "Pokémon Pikachu Jet NH", registration: "JA894A", notes: "Boeing 787-9 — launched 2023" },
  // (JA616A Demon Slayer removed — final flight Oct 2023, partnership ended
  // May 2024; aircraft repainted to standard ANA livery.)
  { id: "ana-flying-honu-lani", airline: "All Nippon Airways", liveryName: "Flying Honu (Lani)", registration: "JA381A", notes: "Airbus A380-800 — Honolulu route" },
  { id: "ana-flying-honu-kai", airline: "All Nippon Airways", liveryName: "Flying Honu (Kai)", registration: "JA382A", notes: "Airbus A380-800 — Honolulu route — confirmed active" },
  { id: "ana-flying-honu-ka-la", airline: "All Nippon Airways", liveryName: "Flying Honu (Ka La)", registration: "JA383A", notes: "Airbus A380-800 — Honolulu route" },

  // --- Japan Transocean Air (JTA) -------------------------------------
  { id: "jta-jinbei-1", airline: "Japan Transocean Air", liveryName: "Jinbei Jet (Whale Shark)", registration: "JA05RK", notes: "Boeing 737-800 — confirmed active" },
  { id: "jta-jinbei-junior", airline: "Japan Transocean Air", liveryName: "Jinbei Jr. Jet", registration: "JA06RK", notes: "Boeing 737-800" },

  // --- Sichuan Airlines (Panda Route) ---------------------------------
  { id: "sichuan-panda-route-a350", airline: "Sichuan Airlines", liveryName: "Panda Route Livery (熊猫之路)", registration: "B-32G6", notes: "Airbus A350-900 — entered service June 2025" },
  { id: "sichuan-panda-route-original", airline: "Sichuan Airlines", liveryName: "Panda Route Livery (熊猫之路)", registration: "B-301D", notes: "Airbus A350-900 — original panda jet, delivered Aug 2018" },
  { id: "sichuan-panda-route-32g2", airline: "Sichuan Airlines", liveryName: "Panda Route Livery (熊猫之路)", registration: "B-32G2", notes: "Airbus A350-900 — 8th panda jet, delivered Jun 2024" },
  // (B-5945 Chengdu Panda removed — could not verify current livery.)

  // --- Air China ------------------------------------------------------
  { id: "air-china-star-alliance-77w", airline: "Air China", liveryName: "Star Alliance Livery", registration: "B-2032", notes: "Boeing 777-300ER — confirmed active 2024-2025" },
  // (B-6075 Star Alliance A330 removed — aircraft retired ~2020.)
  // (B-2047 Phoenix Heritage removed — actual livery was France-China 50yr
  // anniversary 2014, no confirmation it remains in 2024.)

  // --- China Eastern --------------------------------------------------
  // (B-2025 SkyTeam removed — recent photos show standard China Eastern
  // paint, no SkyTeam billboard livery currently applied.)
  // (B-6128 Disney Tomorrowland removed — old livery, unverifiable in 2024.)

  // --- China Southern -------------------------------------------------
  // (B-1395 SkyTeam removed — registration is actually an Air China 737-8
  // MAX, not China Southern; livery unverifiable.)

  // --- Cathay Pacific -------------------------------------------------
  // (B-KPL "Hong Kong Asia's World City" removed pending verification.)
  // (B-LJB Spirit of Hong Kong removed — Spirit of Hong Kong was applied
  // to a 777-300ER passenger aircraft, not the 747-8F cargo. The 747F
  // received the classic "lettuce leaf sandwich" livery for the 80th
  // anniversary instead.)

  // --- Korean Air -----------------------------------------------------
  // (HL7573 SkyTeam removed — listed in SkyTeam Virtual db but no recent
  // photo evidence the special livery is still applied.)
  // (HL7625 50th Anniversary removed — 2019 emblem on 10 KE aircraft was
  // scheduled to be removed by end of 2019. Actual A380 with the emblem
  // was HL7612, not HL7625.)

  // --- Asiana Airlines ------------------------------------------------
  // (HL7634 A380 reactivated Sep 2023 but Star Alliance livery is unconfirmed; removed pending verification.)

  // ===================================================================
  // SOUTHEAST ASIA / SOUTH ASIA / OCEANIA
  // ===================================================================

  // --- Singapore Airlines ---------------------------------------------
  { id: "sq-star-alliance-77w", airline: "Singapore Airlines", liveryName: "Star Alliance Livery", registration: "9V-SWI", notes: "Boeing 777-300ER" },
  { id: "sq-10000th-airbus-sticker", airline: "Singapore Airlines", liveryName: "10,000th Airbus Aircraft Sticker", registration: "9V-SMF", notes: "Airbus A350-900 — milestone sticker (active 2025)" },

  // --- Thai Airways ---------------------------------------------------
  { id: "tg-star-alliance", airline: "Thai Airways", liveryName: "Star Alliance Livery (Royal Orchid)", registration: "HS-THU", notes: "Airbus A350-900 — named Sakon Nakhon" },

  // --- Malaysia Airlines ----------------------------------------------
  { id: "mh-negaraku", airline: "Malaysia Airlines", liveryName: "Negaraku Livery", registration: "9M-MTX", notes: "Airbus A330-200 — Malaysia flag livery" },
  { id: "mh-oneworld", airline: "Malaysia Airlines", liveryName: "Oneworld Alliance Livery", registration: "9M-MTE", notes: "Airbus A330-323" },

  // --- Garuda Indonesia -----------------------------------------------
  { id: "ga-ayo-pakai-masker-737", airline: "Garuda Indonesia", liveryName: "Ayo Pakai Masker (Wear Masks) Livery", registration: "PK-GFQ", notes: "Boeing 737-800 — confirmed active Dec 2025" },
  { id: "ga-ayo-pakai-masker-777", airline: "Garuda Indonesia", liveryName: "Ayo Pakai Masker (Wear Masks) Livery", registration: "PK-GIJ", notes: "Boeing 777-300ER — applied Nov 2020, confirmed Nov 2024" },

  // --- Vietnam Airlines -----------------------------------------------
  { id: "hvn-skyteam", airline: "Vietnam Airlines", liveryName: "SkyTeam Livery", registration: "VN-A897", notes: "Airbus A350-900 — first A350 in SkyTeam livery worldwide" },

  // --- Philippine Airlines --------------------------------------------
  // (RP-C7775 75th Anniversary removed — wrong reg; the 75 years sticker
  // was on RP-C7774 in 2016 and likely no longer applied.)

  // --- Air India ------------------------------------------------------
  // (Maharaja retro removed — Air India is repainting all aircraft to the new
  // "Vista" livery under Tata; VT-ALJ wears standard livery as of 2023.)

  // --- Air New Zealand ------------------------------------------------
  // (ZK-OKQ All Blacks removed — repainted to Silver Fern in 2016.)
  // (ZK-NZE All Blacks removed — registration not verifiable.)
  // (ZK-OKO Star Alliance removed — last confirmed livery is standard
  // Silver Fern, applied May 2015 after Hobbit livery was removed; no
  // evidence of Star Alliance scheme currently applied.)

  // --- Qantas ---------------------------------------------------------
  { id: "qf-mendoowoorrji", airline: "Qantas", liveryName: "Mendoowoorrji (Indigenous Art)", registration: "VH-XZJ", notes: "Boeing 737-800 — confirmed active" },
  // (VH-XZP Yananyi Dreaming removed — wrong reg; the Yananyi Dreaming
  // livery was on VH-VXB back in 2002 and aircraft has been retired/
  // repainted long ago.)
  // (VH-OEJ Wunala 747 removed — retired/scrapped July 2020.)

  // --- Virgin Australia -----------------------------------------------
  // (VH-VOZ Coral Reef removed — could not verify livery exists currently.)

  // ===================================================================
  // MIDDLE EAST / AFRICA
  // ===================================================================

  // --- Emirates -------------------------------------------------------
  // (A6-EOG Real Madrid removed — wrong reg; the actual Real Madrid livery
  // was on A6-EOD, applied Mar–Jun 2017 and long since removed.)
  // (A6-EUS Year of Tolerance removed — temporary 12-month campaign that
  // ended around Nov 2020.)
  // (A6-EUC Expo 2020 Dubai removed — Emirates began removing the three
  // Expo livery designs from its 40 affected aircraft in March 2023 as
  // it rolled out the new corporate livery.)
  // (A6-EPU United for Wildlife removed — wrong reg; the United for Wildlife
  // livery was on A380 A6-EEI back in Nov 2015 and has long since been
  // removed.)

  // --- Etihad ---------------------------------------------------------
  // (Etihad updated A6-BLM Manchester City — see note. Newer Manchester
  // City 787-9 is A6-BND, replacing the older A330-200 A6-EYE retired 2018.)
  { id: "etd-manchester-city", airline: "Etihad", liveryName: "Manchester City Livery", registration: "A6-BND", notes: "Boeing 787-9 — delivered Oct 2019, confirmed Apr 2024" },
  { id: "etd-20th-anniversary", airline: "Etihad", liveryName: "20th Anniversary Livery", registration: "A6-AEN", notes: "Airbus A321neo — unveiled Jun 25, 2024" },
  // (A6-EYS Year of Zayed removed — wrong reg; 2018 livery was on A6-EYH.)

  // --- Qatar Airways --------------------------------------------------
  // (A7-BAU FC Bayern removed — Bayern partnership ended June 2023.)
  // (A7-BAA FIFA World Cup 2022 removed — wrong reg; 2022 liveries were on
  // A7-BEB / A7-BEJ and have been removed since the tournament.)
  { id: "qr-psg", airline: "Qatar Airways", liveryName: "Paris Saint-Germain Livery", registration: "A7-BED", notes: "Boeing 777-300ER — 2025 PSG UCL victory livery" },
  { id: "qr-oneworld", airline: "Qatar Airways", liveryName: "Oneworld Alliance Livery", registration: "A7-BAB", notes: "Boeing 777-300ER" },

  // --- Saudia ---------------------------------------------------------
  // (HZ-AK13 SkyTeam removed — listed in SkyTeam Virtual but no recent
  // photo evidence of the livery on the actual aircraft.)

  // --- Turkish Airlines -----------------------------------------------
  // (TC-JJI Star Alliance removed — no recent confirmation of livery.)
  // (TC-LJH EuroLeague removed — no source ties EuroLeague livery to this
  // tail; TC-LJJ has the UEFA Champions League livery instead.)
  // (TC-JJU 90th Anniversary removed — no verifiable source confirms this
  // reg ever wore the 2023 90-year livery.)

  // --- Ethiopian Airlines ---------------------------------------------
  { id: "et-star-alliance", airline: "Ethiopian Airlines", liveryName: "Star Alliance Livery", registration: "ET-ATG", notes: "Boeing 787-8 — first ET 787 in Star Alliance livery" },

  // --- EgyptAir -------------------------------------------------------
  { id: "ms-star-alliance", airline: "EgyptAir", liveryName: "Star Alliance Livery", registration: "SU-GCS", notes: "Boeing 737-866 — confirmed active 2026" },

  // ===================================================================
  // EUROPE
  // ===================================================================

  // --- Lufthansa ------------------------------------------------------
  // (D-ABYI Siegerflieger removed — special livery applied Jul 2014, removed
  // Jul 2018 after Germany's title defense ended.)
  { id: "lh-diversity-wins", airline: "Lufthansa", liveryName: "Diversity Wins Livery", registration: "D-AIKQ", notes: "Airbus A330-300 — applied Nov 2022 for World Cup" },
  // (D-AIFA Star Alliance A340 removed — aircraft scrapped Feb 2019 after
  // tow-truck fire damage at Frankfurt in June 2018.)
  // (D-AIBL Star Alliance removed — actually a CityLine A319-100, not main-
  // line A320; Star Alliance livery unverifiable in 2024.)
  // (D-ALCC Star Alliance Cargo removed — registration not found in current
  // LH Cargo 777F fleet listings.)
  { id: "lh-lovehansa-sticker", airline: "Lufthansa", liveryName: "Lovehansa Pride Livery", registration: "D-AINY", notes: "Airbus A320neo — initially a sticker; made permanent in 2023" },
  { id: "lh-600th-airbus-sticker", airline: "Lufthansa", liveryName: "600th Airbus Aircraft Sticker", registration: "D-AIEQ", notes: "Airbus A321neo — milestone sticker (Oct 2024)" },
  { id: "lh-fanhansa-aiwk", airline: "Lufthansa", liveryName: "Fanhansa Sticker (Euro 2024)", registration: "D-AIWK", notes: "Airbus A320-214" },
  { id: "lh-fanhansa-aiwi", airline: "Lufthansa", liveryName: "Fanhansa Sticker (Euro 2024)", registration: "D-AIWI", notes: "Airbus A320-214" },
  { id: "lh-fanhansa-aida", airline: "Lufthansa", liveryName: "Fanhansa Sticker (Euro 2024)", registration: "D-AIDA", notes: "Airbus A321-231" },
  { id: "lh-help-alliance-sticker", airline: "Lufthansa", liveryName: "Helping Hands Sticker (help alliance 25 yrs)", registration: "D-AIEP", notes: "Airbus A321neo — first flight Dec 2024" },

  // --- Swiss ----------------------------------------------------------
  // (HB-IJN Star Alliance removed — only verified in 2016/2019 photos;
  // aircraft was stored 2020-2023 and likely repainted on return.)

  // --- Austrian Airlines ----------------------------------------------
  // (OE-LBX Star Alliance removed — only verified in a 2014 photo, no
  // recent confirmation.)

  // --- KLM ------------------------------------------------------------
  { id: "klm-orange-pride", airline: "KLM", liveryName: "Orange Pride Livery + 100 Years Sticker", registration: "PH-BVA", notes: "Boeing 777-300ER — anniversary sticker added 2024" },
  // (PH-BVN 100 Years Retro removed — aircraft is in standard KLM livery;
  // KLM never applied a true retro paint, only the anniversary sticker.)

  // --- Air France -----------------------------------------------------
  // (F-HRBA SkyTeam removed — aircraft never carried SkyTeam livery, user-
  // verified standard Air France paint.)
  // (F-GZNT SkyTeam pending re-verification; oldest source dates the livery
  // to Dec 2016 only — keep removed until confirmed.)
  { id: "af-paris-2024-sticker", airline: "Air France", liveryName: "Paris 2024 Olympic Sticker", registration: "F-HUVJ", notes: "Airbus A350-900 — Olympic & Paralympic logos" },

  // --- British Airways retro fleet ------------------------------------
  // Notes: BA retired all 747s in 2020, so the Negus / Landor / BOAC
  // centenary 747s (G-CIVB, G-BNLY, G-BYGC) are gone. Only the BEA-
  // liveried A319 G-EUPJ remains in service from the 2019 centenary fleet.
  { id: "ba-bea-retro", airline: "British Airways", liveryName: "BEA Retro Livery (1959)", registration: "G-EUPJ", notes: "Airbus A319-100 — returned to service June 2024" },
  { id: "ba-great-futures-sticker", airline: "British Airways", liveryName: "Great Futures Sticker", registration: "G-STBN", notes: "Boeing 777-300ER — applied June 2024" },

  // --- Virgin Atlantic ------------------------------------------------
  { id: "vir-pride", airline: "Virgin Atlantic", liveryName: "Rainbow Pride Livery", registration: "G-VLIB", notes: "Boeing 787-9" },

  // --- Iberia ---------------------------------------------------------
  // (EC-MLB Oneworld removed — aircraft is in standard Iberia paint;
  // flies for Iberia which is a oneworld member but does not wear the
  // alliance's billboard livery.)

  // --- TAP Portugal ---------------------------------------------------
  // (CS-TJU Star Alliance removed — registration not verifiable in TAP fleet.)
  // (CS-TUA Stopover removed — confirmed active in standard TAP livery.)

  // --- Brussels Airlines ----------------------------------------------
  // (OO-SNB Tintin removed — current livery status unverified for 2024.)
  // (OO-SNN Magritte removed — Magritte was on OO-SNC, removed Apr 2021,
  // then repainted in Star Alliance livery May 2021.)
  { id: "sn-magritte-star", airline: "Brussels Airlines", liveryName: "Star Alliance Livery", registration: "OO-SNC", notes: "Airbus A320-214 — repainted Star Alliance May 2021 (was Magritte)" },

  // --- Aegean ---------------------------------------------------------
  // (SX-DVR Star Alliance removed — confirmed in standard Aegean livery
  // via 2024-2025 photos; no Star Alliance billboard scheme applied.)

  // --- SAS ------------------------------------------------------------
  { id: "sas-star-alliance", airline: "SAS", liveryName: "Star Alliance Livery", registration: "SE-RZX", notes: "Airbus A320neo — named Nora Viking" },

  // --- Finnair --------------------------------------------------------
  { id: "fin-marimekko-kivet", airline: "Finnair", liveryName: "Marimekko Kivet Livery", registration: "OH-LWL", notes: "Airbus A350-941 — confirmed active 2024" },
  // (OH-LXL Oneworld livery removed — could not verify livery actually
  // applied; aircraft confirmed flying in standard Finnair paint.)

  // --- LOT Polish -----------------------------------------------------
  // (SP-LRA Star Alliance removed — no recent confirmation of livery on
  // this 787-8.)
  // (SP-LIM 1929 Retro removed pending verification.)

  // --- ITA Airways ----------------------------------------------------
  // (EI-DSW Frecce Tricolori removed — registration not in current ITA
  // fleet; livery was on a former Alitalia A330 that has been retired.)

  // --- Aeroflot -------------------------------------------------------
  // (VQ-BHL Star Alliance removed — Aeroflot's Star Alliance status was
  // suspended in 2022 due to sanctions; aircraft is likely repainted in
  // standard Aeroflot livery.)

  // ===================================================================
  // NORTH AMERICA
  // ===================================================================

  // --- American Airlines Heritage fleet -------------------------------
  // Verified May 2026 against airportspotting.com guide + 2024 spotter
  // photos. Catalog previously had registrations/liveries swapped.
  { id: "aa-twa", airline: "American Airlines", liveryName: "TWA Heritage Livery", registration: "N915NN", notes: "Boeing 737-800 — 1979 TWA scheme" },
  { id: "aa-reno", airline: "American Airlines", liveryName: "Reno Air Heritage Livery", registration: "N916NN", notes: "Boeing 737-800" },
  { id: "aa-aircal", airline: "American Airlines", liveryName: "AirCal Heritage Livery", registration: "N917NN", notes: "Boeing 737-800" },
  { id: "aa-american-heritage", airline: "American Airlines", liveryName: "American Heritage (Polished Metal)", registration: "N921NN", notes: "Boeing 737-800" },
  { id: "aa-astrojet", airline: "American Airlines", liveryName: "AstroJet Retro Livery", registration: "N905NN", notes: "Boeing 737-800 — 1962 scheme" },
  { id: "aa-psa-a319", airline: "American Airlines", liveryName: "PSA Heritage Livery", registration: "N742PS", notes: "Airbus A319-112" },
  { id: "aa-usairways-a321", airline: "American Airlines", liveryName: "US Airways Heritage Livery", registration: "N578UW", notes: "Airbus A321-200 — kept original US Airways paint post-2015 merger" },
  // (N791AN Oneworld removed — Jan 2021 photo shows Oneworld livery, but
  // Nov 2023 photo shows standard AA paint; aircraft was repainted.)
  // (N918NN, N919NN, N920NN — no confirmation these tails carry heritage
  // liveries. Removed.)
  // (N744P Piedmont Heritage A319 removed — special livery was repainted
  // to standard AA by April 2023.)

  // --- Delta Air Lines ------------------------------------------------
  { id: "dl-team-usa", airline: "Delta Air Lines", liveryName: "Team USA Olympics Livery", registration: "N411DX", notes: "Airbus A330-900neo — unveiled Dec 2021, active 2024" },
  // (N722TW SkyTeam removed — Delta has long since retired all SkyTeam
  // billboard liveries on its 757 fleet. The only photo evidence dated
  // back to 2011 — user-confirmed the aircraft now wears standard paint.)

  // --- United Airlines ------------------------------------------------
  { id: "ua-star-alliance-764", airline: "United Airlines", liveryName: "Star Alliance Livery", registration: "N76054", notes: "Boeing 767-400ER" },
  { id: "ua-star-alliance-777", airline: "United Airlines", liveryName: "Star Alliance Livery", registration: "N794UA", notes: "Boeing 777-200" },
  // (N12010 "California Friendly Skies" removed — registration was reassigned
  // to a 787-10, livery on a different tail unverified.)

  // --- Alaska Airlines ------------------------------------------------
  { id: "as-salmon-thirty", airline: "Alaska Airlines", liveryName: "Salmon-Thirty-Salmon Livery", registration: "N570AS", notes: "Boeing 737-700" },
  // (N493AS "More to Love" removed — livery retired October 2023, aircraft
  // repainted in standard Alaska livery.)
  { id: "as-toontown-mickey", airline: "Alaska Airlines", liveryName: "Mickey's Toontown Express (Disneyland)", registration: "N565AS", notes: "Boeing 737-800 — debuted 2024" },
  { id: "as-honoring-people", airline: "Alaska Airlines", liveryName: "Honoring Those Who Serve", registration: "N559AS", notes: "Boeing 737-800 — confirmed active" },

  // --- Hawaiian Airlines ----------------------------------------------
  // (Removed N380HA "Pualani Retro" — Pualani is Hawaiian's standard fleet
  // livery, not a special. Add specific Hawaiian specials here if any.)

  // --- JetBlue --------------------------------------------------------
  { id: "b6-bluericua", airline: "JetBlue", liveryName: "Bluericua (Puerto Rico)", registration: "N506JB", notes: "Airbus A320-232 — confirmed active 2024" },
  { id: "b6-veterans", airline: "JetBlue", liveryName: "Vets in Blue Veterans Livery", registration: "N775JB", notes: "Airbus A320-232 — refreshed 2022, active 2026" },
  // (N709JB Bluemanity, N779JB BlueGrass, N828JB Spirit of NY removed —
  // current livery status unverified for 2024.)

  // --- WestJet --------------------------------------------------------
  // (All WestJet Disney liveries — Frozen C-GWSZ, Magic Plane C-GWSV, Toy
  // Story C-FYJB — were removed in 2024 when the WestJet/Disney
  // co-branding agreement ended. Aircraft are still flying but in standard
  // WestJet livery.)

  // --- Air Canada -----------------------------------------------------
  { id: "ac-trans-canada-retro", airline: "Air Canada", liveryName: "Trans-Canada Air Lines Retro Livery", registration: "C-GNBN", notes: "Airbus A220-300 — retro paint since March 2021" },
  // (C-FNNQ Star Alliance removed — couldn't confirm livery still applied
  // in 2025/2026 photos; aircraft active but in standard AC paint.)
  { id: "ac-go-canada-go-sticker", airline: "Air Canada", liveryName: "Go Canada Go Olympic Sticker", registration: "C-FITW", notes: "Boeing 777-300ER — Paris 2024" },

  // --- Aeromexico -----------------------------------------------------
  { id: "am-quetzalcoatl", airline: "Aeroméxico", liveryName: "Quetzalcoatl Livery", registration: "XA-ADL", notes: "Boeing 787-9 — confirmed active" },

  // --- LATAM National Colors series (2024) ---------------------------
  // Verified individually against published spotter photos.
  { id: "lan-brazil", airline: "LATAM", liveryName: "National Colors — Brazil", registration: "PR-XBG", notes: "Airbus A320neo — painted Jan 2024" },
  { id: "lan-colombia", airline: "LATAM", liveryName: "National Colors — Colombia", registration: "CC-BFE", notes: "Airbus A320 — painted Apr 2024" },
  { id: "lan-ecuador", airline: "LATAM", liveryName: "National Colors — Ecuador", registration: "HC-CPR", notes: "Airbus A320 — painted May 2024" },
  { id: "lan-peru", airline: "LATAM", liveryName: "National Colors — Peru", registration: "CC-BFW", notes: "Airbus A320 — painted Jun-Jul 2024" },

  // --- Avianca --------------------------------------------------------
  // (N491TA Star Alliance removed — aircraft is an A320-233 stored since
  // November 2020.)
  { id: "ava-pride-sticker", airline: "Avianca", liveryName: "Pride Rainbow Tail Sticker", registration: "N724AV", notes: "Airbus A320-214 — active March 2026" },

  // --- Alaska Airlines (additional sticker liveries) ------------------
  { id: "as-fly-with-pride-sticker", airline: "Alaska Airlines", liveryName: "Fly With Pride Sticker", registration: "N854VA", notes: "Airbus A320-200 — rainbow engines" },

  // --- Qantas (additional sticker) ------------------------------------
  { id: "qf-love-is-in-the-air-sticker", airline: "Qantas", liveryName: "Love Is in the Air Pride Sticker", registration: "VH-EBL", notes: "Airbus A330-200 — rainbow logo" },

  // --- DHL (cargo) ----------------------------------------------------
  { id: "dhl-pride-sticker", airline: "DHL", liveryName: "Pride Tail Stripes Sticker", registration: "D-AEAS", notes: "Airbus A300 (cargo)" },

  // --- LATAM ----------------------------------------------------------
  { id: "latam-conheca-brasil-voando", airline: "LATAM", liveryName: "Get to Know Brazil: Flying Sticker", registration: "PR-XBH", notes: "Airbus A320neo — themed campaign" },

  // --- American Airlines (additional sticker) -------------------------
  { id: "aa-stand-up-to-cancer-sticker", airline: "American Airlines", liveryName: "Stand Up to Cancer Sticker", registration: "N162AA", notes: "Airbus A321 — 22,000+ names painted on fuselage" },

  // --- Iberia ---------------------------------------------------------
  { id: "ib-75-puerto-rico-sticker", airline: "Iberia", liveryName: "75 Años Volando a Puerto Rico Sticker", registration: "EC-MCS", notes: "Airbus A320-214 — anniversary route sticker" },

  // --- FedEx (cargo titles/decals) ------------------------------------
  { id: "fedex-panda-express-titles", airline: "FedEx", liveryName: "Panda Express Titles", registration: "N886FD", notes: "Boeing 777F — giant panda transport missions" },
];

export const specialLiveriesByRegistration = new Map(
  specialLiveries.map((livery) => [livery.registration.toUpperCase(), livery]),
);

export function findSpecialLiveryByRegistration(
  registration: string | undefined | null,
): SpecialLivery | undefined {
  if (!registration) return undefined;
  return specialLiveriesByRegistration.get(registration.toUpperCase());
}
