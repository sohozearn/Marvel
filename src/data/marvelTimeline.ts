export interface MarvelEntry {
  main: string;
  sub?: string;
  part?: string;
  yr: string;
  st: string;
  group: string;
  /** Specific item tags for accurate crossover/appearance connections */
  tags?: string[];
  /** Extra search keywords (e.g. character/franchise aliases) */
  keywords?: string;
}

export const leftItems: MarvelEntry[] = [
  { main: "CAPTAIN AMERICA", part: "1", yr: "1944", st: "st-cap", group: "cap_legacy" },
  { main: "HOWARD THE DUCK", yr: "1986", st: "st-marvel", group: "howard" },
  { main: "THE PUNISHER", part: "1", yr: "1989", st: "st-blade", group: "punisher" },
  { main: "CAPTAIN AMERICA", part: "2", yr: "1990", st: "st-cap", group: "cap_legacy" },
  { main: "FANTASTIC FOUR", part: "0", yr: "1994", st: "st-ff", group: "ff" },

  { main: "BLADE", part: "1", yr: "1998", st: "st-blade", group: "blade" },
  { main: "X-MEN", part: "1", yr: "2000", st: "st-xmen", group: "xmen" },
  { main: "BLADE", part: "2", yr: "2002", st: "st-blade", group: "blade" },
  { main: "SPIDER-MAN", part: "1", yr: "2002", st: "st-spidey", group: "spidey_raimi" },
  { main: "DAREDEVIL", yr: "2003", st: "st-deadpool", group: "daredevil_legacy" },

  { main: "X2", sub: "X-MEN", part: "2", yr: "2003", st: "st-xmen", group: "xmen" },
  { main: "HULK", yr: "2003", st: "st-hulk", group: "hulk_legacy" },
  { main: "THE PUNISHER", part: "2", yr: "2004", st: "st-blade", group: "punisher" },
  { main: "SPIDER-MAN", part: "2", yr: "2004", st: "st-spidey", group: "spidey_raimi" },
  { main: "BLADE", part: "3", sub: "TRINITY", yr: "2004", st: "st-blade", group: "blade" },

  { main: "ELEKTRA", yr: "2005", st: "st-deadpool", group: "elektra" },
  { main: "FANTASTIC FOUR", part: "1", yr: "2005", st: "st-ff", group: "ff" },
  { main: "X-MEN", part: "3", sub: "LAST STAND", yr: "2006", st: "st-xmen", group: "xmen" },
  { main: "GHOST RIDER", part: "1", yr: "2007", st: "st-ghost", group: "ghost_rider" },
  { main: "SPIDER-MAN", part: "3", yr: "2007", st: "st-spidey", group: "spidey_raimi" },

  { main: "FANTASTIC FOUR", part: "2", sub: "SILVER SURFER", yr: "2007", st: "st-ff", group: "ff" },
  { main: "PUNISHER", part: "3", sub: "WAR ZONE", yr: "2008", st: "st-blade", group: "punisher" },
  { main: "X-MEN ORIGINS", sub: "WOLVERINE", yr: "2009", st: "st-xmen", group: "wolverine" },
  { main: "X-MEN", sub: "FIRST CLASS", yr: "2011", st: "st-xmen", group: "xmen" },
  { main: "GHOST RIDER", part: "2", yr: "2011", st: "st-ghost", group: "ghost_rider" },

  { main: "AMAZING SPIDER-MAN", part: "1", yr: "2012", st: "st-spidey", group: "spidey_tasm" },
  { main: "THE WOLVERINE", part: "2", yr: "2013", st: "st-xmen", group: "wolverine" },
  { main: "AGENTS OF S.H.I.E.L.D.", sub: "SERIES", yr: "2013", st: "st-series", group: "shield" },
  { main: "X-MEN", sub: "DAYS OF FUTURE", yr: "2014", st: "st-xmen", group: "xmen" },
  { main: "AMAZING SPIDER-MAN", part: "2", yr: "2014", st: "st-spidey", group: "spidey_tasm" },

  { main: "AGENT CARTER", sub: "SERIES", yr: "2015", st: "st-series", group: "agent_carter" },
  { main: "DAREDEVIL", sub: "NETFLIX SERIES", yr: "2015", st: "st-series", group: "dd_netflix" },
  { main: "JESSICA JONES", sub: "SERIES", yr: "2015", st: "st-series", group: "jj_netflix" },
  { main: "FANTASTIC FOUR", part: "2015", yr: "2015", st: "st-ff", group: "ff" },
  { main: "DEADPOOL", part: "1", yr: "2016", st: "st-deadpool", group: "deadpool" },

  { main: "X-MEN", sub: "APOCALYPSE", yr: "2016", st: "st-xmen", group: "xmen" },
  { main: "LUKE CAGE", sub: "SERIES", yr: "2016", st: "st-series", group: "lc_netflix" },
  { main: "IRON FIST", sub: "SERIES", yr: "2017", st: "st-series", group: "if_netflix" },
  { main: "THE DEFENDERS", sub: "SERIES", yr: "2017", st: "st-series", group: "defenders" },
  { main: "LOGAN", part: "3", sub: "WOLVERINE", yr: "2017", st: "st-xmen", group: "wolverine" },

  { main: "THE PUNISHER", sub: "SERIES", yr: "2017", st: "st-series", group: "punisher_series" },
  { main: "INHUMANS", sub: "SERIES", yr: "2017", st: "st-series", group: "inhumans" },
  { main: "RUNAWAYS", sub: "SERIES", yr: "2017", st: "st-series", group: "runaways" },
  { main: "DEADPOOL", part: "2", yr: "2018", st: "st-deadpool", group: "deadpool" },
  { main: "CLOAK & DAGGER", sub: "SERIES", yr: "2018", st: "st-series", group: "cloak_dagger" },

  { main: "VENOM", part: "1", yr: "2018", st: "st-venom", group: "venom" },
  { main: "SPIDER-VERSE", part: "1", sub: "INTO THE", yr: "2018", st: "st-spidey", group: "spiderverse" },
  { main: "DARK PHOENIX", yr: "2019", st: "st-xmen", group: "xmen" },
  { main: "THE NEW MUTANTS", yr: "2020", st: "st-xmen", group: "new_mutants" },
  { main: "HELSTROM", sub: "SERIES", yr: "2020", st: "st-series", group: "helstrom" },

  { main: "VENOM", part: "2", sub: "CARNAGE", yr: "2021", st: "st-venom", group: "venom" },
  { main: "MORBIUS", yr: "2022", st: "st-venom", group: "morbius" },
  { main: "SPIDER-VERSE", part: "2", sub: "ACROSS THE", yr: "2023", st: "st-spidey", group: "spiderverse" },
  { main: "MADAME WEB", yr: "2024", st: "st-spidey", group: "madame_web" },
  { main: "VENOM", part: "3", sub: "LAST DANCE", yr: "2024", st: "st-venom", group: "venom" },

  { main: "KRAVEN", sub: "THE HUNTER", yr: "2024", st: "st-venom", group: "kraven" },
  { main: "SPIDER-VERSE", part: "3", sub: "BEYOND THE", yr: "2027", st: "st-spidey", group: "spiderverse" },
  { main: "LEGACY ARCHIVE", sub: "1944–2027", yr: "ALL", st: "st-marvel", group: "legacy_all" },
  { main: "SONY / FOX ERA", sub: "COMPLETE", yr: "2026", st: "st-xmen", group: "legacy_all" },
  { main: "MULTIVERSE LINK", sub: "TO MCU", yr: "2026", st: "st-strange", group: "avengers" }
];

export const rightItems: MarvelEntry[] = [
  { main: "IRON MAN", part: "1", yr: "2008", st: "st-iron", group: "ironman" },
  { main: "INCREDIBLE HULK", yr: "2008", st: "st-hulk", group: "hulk_mcu" },
  { main: "IRON MAN", part: "2", yr: "2010", st: "st-iron", group: "ironman" },
  { main: "THOR", part: "1", yr: "2011", st: "st-thor", group: "thor" },
  { main: "CAPTAIN AMERICA", part: "1", sub: "FIRST AVENGER", yr: "2011", st: "st-cap", group: "cap_mcu" },

  { main: "THE AVENGERS", part: "1", yr: "2012", st: "st-avengers", group: "avengers", tags: ["ironman", "cap_mcu", "thor", "hulk_mcu", "black_widow", "hawkeye"] },
  { main: "IRON MAN", part: "3", yr: "2013", st: "st-iron", group: "ironman" },
  { main: "THOR", part: "2", sub: "DARK WORLD", yr: "2013", st: "st-thor", group: "thor" },
  { main: "CAPTAIN AMERICA", part: "2", sub: "WINTER SOLDIER", yr: "2014", st: "st-cap", group: "cap_mcu", tags: ["black_widow", "fatws", "shield"] },
  { main: "GUARDIANS", part: "1", sub: "OF THE GALAXY", yr: "2014", st: "st-gotg", group: "gotg" },

  { main: "AVENGERS", part: "2", sub: "AGE OF ULTRON", yr: "2015", st: "st-avengers", group: "avengers", tags: ["ironman", "cap_mcu", "thor", "hulk_mcu", "black_widow", "hawkeye", "wandavision"] },
  { main: "ANT-MAN", part: "1", yr: "2015", st: "st-ant", group: "antman" },
  { main: "CAPTAIN AMERICA", part: "3", sub: "CIVIL WAR", yr: "2016", st: "st-cap", group: "cap_mcu", tags: ["panther", "ironman", "spidey_mcu", "antman", "black_widow", "hawkeye", "wandavision", "fatws"] },
  { main: "DOCTOR STRANGE", part: "1", yr: "2016", st: "st-strange", group: "strange" },
  { main: "GUARDIANS", part: "2", sub: "VOL. 2", yr: "2017", st: "st-gotg", group: "gotg" },

  { main: "SPIDER-MAN", part: "1", sub: "HOMECOMING", yr: "2017", st: "st-spidey", group: "spidey_mcu", tags: ["ironman"] },
  { main: "THOR", part: "3", sub: "RAGNAROK", yr: "2017", st: "st-thor", group: "thor", tags: ["hulk_mcu", "loki", "strange"] },
  { main: "BLACK PANTHER", part: "1", yr: "2018", st: "st-panther", group: "panther" },
  { main: "AVENGERS", part: "3", sub: "INFINITY WAR", yr: "2018", st: "st-avengers", group: "avengers", tags: ["panther", "ironman", "cap_mcu", "thor", "hulk_mcu", "gotg", "strange", "spidey_mcu", "wandavision", "black_widow", "loki"] },
  { main: "ANT-MAN & WASP", part: "2", yr: "2018", st: "st-ant", group: "antman" },

  { main: "CAPTAIN MARVEL", part: "1", yr: "2019", st: "st-marvel", group: "cap_marvel" },
  { main: "AVENGERS", part: "4", sub: "ENDGAME", yr: "2019", st: "st-avengers", group: "avengers", tags: ["panther", "ironman", "cap_mcu", "thor", "hulk_mcu", "gotg", "strange", "spidey_mcu", "antman", "cap_marvel", "wandavision", "black_widow", "hawkeye", "fatws", "loki"] },
  { main: "SPIDER-MAN", part: "2", sub: "FAR FROM HOME", yr: "2019", st: "st-spidey", group: "spidey_mcu" },
  { main: "WANDAVISION", sub: "SERIES", yr: "2021", st: "st-series", group: "wandavision" },
  { main: "FALCON & WINTER", sub: "SERIES", yr: "2021", st: "st-series", group: "fatws", tags: ["panther", "cap_mcu"] },

  { main: "LOKI", part: "S1-S2", sub: "SERIES", yr: "2021", st: "st-series", group: "loki", tags: ["thor"] },
  { main: "BLACK WIDOW", yr: "2021", st: "st-deadpool", group: "black_widow", tags: ["thunderbolts"] },
  { main: "WHAT IF...?", sub: "SERIES", yr: "2021", st: "st-series", group: "what_if", tags: ["panther", "ironman", "cap_mcu", "thor", "strange", "cap_marvel", "gotg"] },
  { main: "SHANG-CHI", sub: "TEN RINGS", yr: "2021", st: "st-iron", group: "shang_chi" },
  { main: "ETERNALS", yr: "2021", st: "st-marvel", group: "eternals" },

  { main: "HAWKEYE", sub: "SERIES", yr: "2021", st: "st-series", group: "hawkeye", tags: ["echo", "black_widow"] },
  { main: "SPIDER-MAN", part: "3", sub: "NO WAY HOME", yr: "2021", st: "st-spidey", group: "spidey_mcu", tags: ["spidey_raimi", "spidey_tasm", "strange", "dd_netflix", "venom"] },
  { main: "MOON KNIGHT", sub: "SERIES", yr: "2022", st: "st-series", group: "moon_knight" },
  { main: "DOCTOR STRANGE", part: "2", sub: "MULTIVERSE", yr: "2022", st: "st-strange", group: "strange", tags: ["wandavision", "xmen", "ff", "inhumans"] },
  { main: "MS. MARVEL", sub: "SERIES", yr: "2022", st: "st-series", group: "ms_marvel", tags: ["cap_marvel"] },

  { main: "THOR", part: "4", sub: "LOVE & THUNDER", yr: "2022", st: "st-thor", group: "thor", tags: ["gotg"] },
  { main: "I AM GROOT", sub: "SERIES", yr: "2022", st: "st-series", group: "gotg" },
  { main: "SHE-HULK", sub: "SERIES", yr: "2022", st: "st-series", group: "she_hulk", tags: ["hulk_mcu", "dd_netflix"] },
  { main: "WEREWOLF BY NIGHT", sub: "SPECIAL", yr: "2022", st: "st-ghost", group: "specials" },
  { main: "BLACK PANTHER", part: "2", sub: "WAKANDA FOREVER", yr: "2022", st: "st-panther", group: "panther", tags: ["ironheart"] },

  { main: "GOTG HOLIDAY", sub: "SPECIAL", yr: "2022", st: "st-gotg", group: "gotg" },
  { main: "ANT-MAN", part: "3", sub: "QUANTUMANIA", yr: "2023", st: "st-ant", group: "antman", tags: ["loki"] },
  { main: "GUARDIANS", part: "3", sub: "VOL. 3", yr: "2023", st: "st-gotg", group: "gotg" },
  { main: "SECRET INVASION", sub: "SERIES", yr: "2023", st: "st-series", group: "secret_invasion", tags: ["cap_marvel"] },
  { main: "THE MARVELS", part: "2", yr: "2023", st: "st-marvel", group: "cap_marvel", tags: ["ms_marvel", "wandavision"], keywords: "captain marvel ms marvel" },

  { main: "ECHO", sub: "SERIES", yr: "2024", st: "st-series", group: "echo", tags: ["dd_netflix", "hawkeye"] },
  { main: "DEADPOOL & WOLVERINE", yr: "2024", st: "st-deadpool", group: "deadpool", tags: ["wolverine", "xmen", "blade", "elektra", "ff"] },
  { main: "AGATHA ALL ALONG", sub: "SERIES", yr: "2024", st: "st-series", group: "wandavision" },
  { main: "YOUR FRIENDLY SPIDEY", sub: "SERIES", yr: "2025", st: "st-series", group: "spidey_mcu", keywords: "spider-man spiderman" },
  { main: "CAPTAIN AMERICA", part: "4", sub: "BRAVE NEW WORLD", yr: "2025", st: "st-cap", group: "cap_mcu", tags: ["fatws", "hulk_mcu"] },

  { main: "DAREDEVIL", sub: "BORN AGAIN", yr: "2025", st: "st-series", group: "dd_born_again", tags: ["dd_netflix", "punisher_series", "echo"] },
  { main: "THUNDERBOLTS*", yr: "2025", st: "st-marvel", group: "thunderbolts", tags: ["black_widow", "fatws", "antman"] },
  { main: "IRONHEART", sub: "SERIES", yr: "2025", st: "st-series", group: "ironheart", tags: ["panther", "ironman"] },
  { main: "EYES OF WAKANDA", sub: "SERIES", yr: "2025", st: "st-series", group: "panther", keywords: "black panther" },
  { main: "FANTASTIC FOUR", sub: "FIRST STEPS", yr: "2025", st: "st-ff", group: "ff" },

  { main: "MARVEL ZOMBIES", sub: "SERIES", yr: "2025", st: "st-series", group: "what_if" },
  { main: "WONDER MAN", sub: "SERIES", yr: "2025", st: "st-series", group: "wonder_man" },
  { main: "SPIDER-MAN", part: "4", sub: "BRAND NEW DAY", yr: "2026", st: "st-spidey", group: "spidey_mcu" },
  { main: "VISIONQUEST", sub: "SERIES", yr: "2026", st: "st-series", group: "wandavision" },
  { main: "BLADE (MCU)", sub: "REBOOT", yr: "TBD", st: "st-blade", group: "blade" }
];

/** Cross-franchise / legacy-to-MCU connections */
export const RELATED_GROUPS: Record<string, string[]> = {
  panther: ["ironheart"],
  ironheart: ["panther", "ironman"],
  ironman: ["ironheart", "spidey_mcu"],
  cap_mcu: ["cap_legacy", "fatws", "thunderbolts"],
  cap_legacy: ["cap_mcu", "agent_carter"],
  fatws: ["cap_mcu", "thunderbolts"],
  agent_carter: ["cap_legacy", "cap_mcu", "shield"],
  dd_netflix: ["dd_born_again", "defenders", "punisher_series", "echo", "daredevil_legacy"],
  dd_born_again: ["dd_netflix", "defenders", "punisher_series", "echo", "daredevil_legacy"],
  daredevil_legacy: ["elektra", "dd_netflix", "dd_born_again"],
  elektra: ["daredevil_legacy", "deadpool"],
  defenders: ["dd_netflix", "jj_netflix", "lc_netflix", "if_netflix", "dd_born_again"],
  jj_netflix: ["defenders"],
  lc_netflix: ["defenders"],
  if_netflix: ["defenders"],
  punisher: ["punisher_series", "dd_netflix", "dd_born_again"],
  punisher_series: ["punisher", "dd_netflix", "dd_born_again"],
  echo: ["hawkeye", "dd_netflix", "dd_born_again"],
  spidey_mcu: ["spidey_raimi", "spidey_tasm", "spiderverse", "venom"],
  spidey_raimi: ["spidey_mcu", "spidey_tasm", "spiderverse"],
  spidey_tasm: ["spidey_mcu", "spidey_raimi", "spiderverse"],
  spiderverse: ["spidey_mcu", "spidey_raimi", "spidey_tasm", "venom"],
  venom: ["spidey_mcu", "spiderverse", "morbius", "madame_web", "kraven"],
  xmen: ["wolverine", "deadpool", "new_mutants"],
  wolverine: ["xmen", "deadpool"],
  deadpool: ["wolverine", "xmen"],
  new_mutants: ["xmen"],
  hulk_mcu: ["hulk_legacy", "she_hulk"],
  hulk_legacy: ["hulk_mcu", "she_hulk"],
  she_hulk: ["hulk_mcu", "hulk_legacy", "dd_netflix"],
  cap_marvel: ["ms_marvel", "secret_invasion"],
  ms_marvel: ["cap_marvel"],
  secret_invasion: ["cap_marvel"],
  hawkeye: ["black_widow", "echo"],
  black_widow: ["hawkeye", "thunderbolts"],
  thunderbolts: ["black_widow", "fatws"],
  strange: ["wandavision", "spidey_mcu"],
  wandavision: ["strange"],
  loki: ["thor", "antman"],
  thor: ["loki", "gotg"],
};
