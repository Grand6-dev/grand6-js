// Made by scripts/types.ts from the OpenAPI document. Do not edit.

export type Error = {
  error: {
    code: "bad_request" | "unauthorized" | "plan_required" | "not_found" | "rate_limited" | "internal";
    message: string;
    docs: string;
  };
};

export type ListMeta = {
  total: number;
  limit: number;
  /** Send it as cursor to get the next page. Null on the last page. */
  next_cursor: string | null;
  credits: string;
};

export type Position = {
  /** Metres east. */
  x: number;
  /** Metres north. */
  y: number;
  z: number | null;
  precision: "exact" | "approximate" | null;
};

export type Media = {
  kind: "image" | "video" | "icon";
  url: string;
  /** False when the address is an embed on another site. */
  hosted: boolean;
  width: number | null;
  height: number | null;
  alt: string | null;
  license: string;
  author: string | null;
};

export type Entity = {
  id: string;
  kind?: "place" | "region" | "vehicle" | "weapon" | "character" | "mission" | "stranger" | "activity" | "business" | "property" | "collectible" | "robbery" | "safe" | "animal" | "item" | "brand" | "radio" | "cheat" | "glitch" | "trick" | "bug" | "easter_egg" | "achievement";
  category?: string | null;
  slug?: string;
  name?: string;
  summary?: string | null;
  /** Depends on the kind. An unknown value is left out. */
  attrs?: Attrs_place | Attrs_region | Attrs_vehicle | Attrs_weapon | Attrs_character | Attrs_mission | Attrs_stranger | Attrs_activity | Attrs_business | Attrs_property | Attrs_collectible | Attrs_robbery | Attrs_safe | Attrs_animal | Attrs_item | Attrs_brand | Attrs_radio | Attrs_cheat | Attrs_glitch | Attrs_trick | Attrs_bug | Attrs_easter_egg | Attrs_achievement;
  position?: Position | null;
  region?: {
    id: string;
    slug: string;
    name: string;
  } | null;
  status?: "verified" | "reported" | "disputed" | "patched" | "removed";
  /** The last game version it was confirmed on. */
  game_version?: string | null;
  spoiler?: boolean;
  /** True when texts were left out. Send spoilers=true to get them. */
  spoiler_hidden?: boolean;
  media?: Array<Media>;
  lang?: "en" | "es" | "pt" | "de" | "fr" | "ru";
  created_at?: string;
  updated_at?: string;
};

export type EntityList = {
  data: Array<Entity>;
  meta: ListMeta;
};

export type EntityDetail = {
  data: {
    id: string;
    kind?: "place" | "region" | "vehicle" | "weapon" | "character" | "mission" | "stranger" | "activity" | "business" | "property" | "collectible" | "robbery" | "safe" | "animal" | "item" | "brand" | "radio" | "cheat" | "glitch" | "trick" | "bug" | "easter_egg" | "achievement";
    category?: string | null;
    slug?: string;
    name?: string;
    summary?: string | null;
    /** Depends on the kind. An unknown value is left out. */
    attrs?: Attrs_place | Attrs_region | Attrs_vehicle | Attrs_weapon | Attrs_character | Attrs_mission | Attrs_stranger | Attrs_activity | Attrs_business | Attrs_property | Attrs_collectible | Attrs_robbery | Attrs_safe | Attrs_animal | Attrs_item | Attrs_brand | Attrs_radio | Attrs_cheat | Attrs_glitch | Attrs_trick | Attrs_bug | Attrs_easter_egg | Attrs_achievement;
    position?: Position | null;
    region?: {
      id: string;
      slug: string;
      name: string;
    } | null;
    status?: "verified" | "reported" | "disputed" | "patched" | "removed";
    /** The last game version it was confirmed on. */
    game_version?: string | null;
    spoiler?: boolean;
    /** True when texts were left out. Send spoilers=true to get them. */
    spoiler_hidden?: boolean;
    media?: Array<Media>;
    lang?: "en" | "es" | "pt" | "de" | "fr" | "ru";
    created_at?: string;
    updated_at?: string;
    relations?: Array<{
      type: string;
      direction: "out" | "in";
      entity: {
        id: string;
        kind: "place" | "region" | "vehicle" | "weapon" | "character" | "mission" | "stranger" | "activity" | "business" | "property" | "collectible" | "robbery" | "safe" | "animal" | "item" | "brand" | "radio" | "cheat" | "glitch" | "trick" | "bug" | "easter_egg" | "achievement";
        slug: string;
        name: string;
      };
    }>;
  };
  meta: {
    credits: string;
  };
};

export type NearbyEntity = {
  id: string;
  kind?: "place" | "region" | "vehicle" | "weapon" | "character" | "mission" | "stranger" | "activity" | "business" | "property" | "collectible" | "robbery" | "safe" | "animal" | "item" | "brand" | "radio" | "cheat" | "glitch" | "trick" | "bug" | "easter_egg" | "achievement";
  category?: string | null;
  slug?: string;
  name?: string;
  summary?: string | null;
  /** Depends on the kind. An unknown value is left out. */
  attrs?: Attrs_place | Attrs_region | Attrs_vehicle | Attrs_weapon | Attrs_character | Attrs_mission | Attrs_stranger | Attrs_activity | Attrs_business | Attrs_property | Attrs_collectible | Attrs_robbery | Attrs_safe | Attrs_animal | Attrs_item | Attrs_brand | Attrs_radio | Attrs_cheat | Attrs_glitch | Attrs_trick | Attrs_bug | Attrs_easter_egg | Attrs_achievement;
  position?: Position | null;
  region?: {
    id: string;
    slug: string;
    name: string;
  } | null;
  status?: "verified" | "reported" | "disputed" | "patched" | "removed";
  /** The last game version it was confirmed on. */
  game_version?: string | null;
  spoiler?: boolean;
  /** True when texts were left out. Send spoilers=true to get them. */
  spoiler_hidden?: boolean;
  media?: Array<Media>;
  lang?: "en" | "es" | "pt" | "de" | "fr" | "ru";
  created_at?: string;
  updated_at?: string;
  /** Metres from the position. */
  distance?: number;
};

export type NearbyList = {
  data: Array<NearbyEntity>;
  meta: ListMeta;
};

export type SearchResult = {
  type: "entity" | "news" | "patch" | "guide";
  id: string;
  kind: "place" | "region" | "vehicle" | "weapon" | "character" | "mission" | "stranger" | "activity" | "business" | "property" | "collectible" | "robbery" | "safe" | "animal" | "item" | "brand" | "radio" | "cheat" | "glitch" | "trick" | "bug" | "easter_egg" | "achievement" | null;
  category: string | null;
  slug: string;
  name: string;
  summary: string | null;
  position: Position | null;
  spoiler: boolean;
  lang: "en" | "es" | "pt" | "de" | "fr" | "ru";
};

export type SearchList = {
  data: Array<SearchResult>;
  meta: ListMeta;
};

export type FeatureCollection = {
  type: "FeatureCollection";
  features: Array<{
    type: "Feature";
    id: string;
    geometry: {
      type: "Point";
      coordinates: Array<number>;
    };
    properties: {
      kind: "place" | "region" | "vehicle" | "weapon" | "character" | "mission" | "stranger" | "activity" | "business" | "property" | "collectible" | "robbery" | "safe" | "animal" | "item" | "brand" | "radio" | "cheat" | "glitch" | "trick" | "bug" | "easter_egg" | "achievement";
      category: string | null;
      slug: string;
      name: string;
      precision: "exact" | "approximate" | null;
      status: "verified" | "reported" | "disputed" | "patched" | "removed";
      spoiler: boolean;
    };
  }>;
  meta: {
    total: number;
    limit: number;
    /** True when there are more points than the limit. */
    truncated: boolean;
    credits: string;
  };
};

export type Article = {
  id: string;
  type?: "news" | "patch" | "guide";
  slug?: string;
  title?: string;
  summary?: string | null;
  /** Markdown. */
  body?: string | null;
  /** True when the publisher of the game announced it. */
  official?: boolean;
  game_version?: string | null;
  /** The announcement of the publisher, if there is one. */
  official_url?: string | null;
  lang?: "en" | "es" | "pt" | "de" | "fr" | "ru";
  published_at?: string;
  updated_at?: string;
};

export type ArticleList = {
  data: Array<Article>;
  meta: ListMeta;
};

export type Change = {
  id: number;
  at: string;
  op: "add" | "update" | "remove";
  item_id: string;
  /** Null when the item is gone. */
  item_type: "entity" | "news" | "patch" | "guide" | null;
  kind: "place" | "region" | "vehicle" | "weapon" | "character" | "mission" | "stranger" | "activity" | "business" | "property" | "collectible" | "robbery" | "safe" | "animal" | "item" | "brand" | "radio" | "cheat" | "glitch" | "trick" | "bug" | "easter_egg" | "achievement" | null;
  slug: string | null;
  fields: Array<string>;
};

export type ChangeList = {
  data: Array<Change>;
  meta: ListMeta & {
    /** Send it as since the next time. */
    last_id: number;
  };
};

export type Status = {
  data: {
    ok: boolean;
    entities: {
      total: number;
      by_kind: Record<string, number>;
    };
    last_change: {
      id: number;
      at: string;
    } | null;
    last_checked_at: string | null;
  };
};

export type Attrs_place = {
  chapter?: number;
  based_on?: string;
  address?: string;
  hours?: string;
  interior?: boolean;
  phone?: string;
};

export type Attrs_region = {
  type?: string;
  population?: number;
  based_on?: string;
};

export type Attrs_vehicle = {
  price?: number;
  top_speed?: number;
  acceleration?: number;
  braking?: number;
  handling?: number;
  manufacturer?: string;
  seats?: number;
  drivetrain?: string;
  based_on?: string;
  sold_at?: string;
  customizable?: boolean;
  body_style?: string;
  model_year?: number;
  tracker?: boolean;
  storage?: number;
  wanted_by?: Array<string>;
  chapter?: number;
  location?: string;
};

export type Attrs_weapon = {
  chapter?: number;
  location?: string;
  price?: number;
  damage?: number;
  fire_rate?: number;
  accuracy?: number;
  range?: number;
  magazine?: number;
  ammo?: string;
  manufacturer?: string;
  based_on?: string;
  attachments?: Array<string>;
};

export type Attrs_character = {
  aliases?: Array<string>;
  gender?: string;
  nationality?: string;
  occupation?: string;
  affiliation?: string;
  actor?: string;
  playable?: boolean;
};

export type Attrs_mission = {
  steps?: Array<string>;
  requirements?: Array<string>;
  video_url?: string;
  chapter?: number;
  reward?: number;
  giver?: string;
  order?: number;
  players_min?: number;
  players_max?: number;
};

export type Attrs_stranger = {
  steps?: Array<string>;
  requirements?: Array<string>;
  video_url?: string;
  chapter?: number;
  reward?: number;
  giver?: string;
  order?: number;
  players_min?: number;
  players_max?: number;
};

export type Attrs_activity = {
  chapter?: number;
  reward?: number;
  players_min?: number;
  players_max?: number;
  hours?: string;
  requirements?: Array<string>;
};

export type Attrs_business = {
  price?: number;
  income?: number;
  owner?: string;
  hours?: string;
  goods?: Array<string>;
};

export type Attrs_property = {
  chapter?: number;
  price?: number;
  income?: number;
  garage?: number;
  perks?: Array<string>;
};

export type Attrs_collectible = {
  works?: string;
  works_on?: string;
  still_works?: string;
  checked?: string;
  about?: string;
  pays?: string;
  note?: string;
  steps?: Array<string>;
  requirements?: Array<string>;
  video_url?: string;
  needed?: string;
  sell_or_keep?: string;
  sell_or_keep_why?: string;
  chapter?: number;
  keep?: boolean;
  set?: string;
  number?: number;
  total?: number;
  reward?: number;
  hint?: string;
};

export type Attrs_robbery = {
  works?: string;
  works_on?: string;
  still_works?: string;
  checked?: string;
  about?: string;
  pays?: string;
  note?: string;
  steps?: Array<string>;
  requirements?: Array<string>;
  video_url?: string;
  solo?: boolean;
  chapter?: number;
  reward_min?: number;
  reward_max?: number;
  cooldown?: number;
  crew?: number;
};

export type Attrs_safe = {
  chapter?: number;
  where?: string;
  code_type?: string;
  mission?: string;
  alt_codes?: Array<string>;
  steps?: Array<string>;
  reward_min?: number;
  reward_max?: number;
  code?: string;
  hint?: string;
  cooldown?: number;
};

export type Attrs_animal = {
  species?: string;
  habitat?: string;
  dangerous?: boolean;
  huntable?: boolean;
  price?: number;
};

export type Attrs_item = {
  price?: number;
  effect?: string;
  sold_at?: string;
};

export type Attrs_brand = {
  industry?: string;
  products?: Array<string>;
  parody_of?: string;
};

export type Attrs_radio = {
  genre?: string;
  frequency?: string;
  host?: string;
  tracks?: Array<string>;
};

export type Attrs_cheat = {
  effect?: string;
  playstation?: string;
  xbox?: string;
  phone?: string;
  disables_trophies?: boolean;
  unlock?: string;
  works?: string;
  works_on?: string;
  checked?: string;
};

export type Attrs_glitch = {
  works?: string;
  works_on?: string;
  still_works?: string;
  checked?: string;
  about?: string;
  pays?: string;
  note?: string;
  steps?: Array<string>;
  requirements?: Array<string>;
  video_url?: string;
  chapter?: number;
  reward?: number;
  repeatable?: boolean;
  solo?: boolean;
  platforms?: Array<string>;
  patched_in?: string;
};

export type Attrs_trick = {
  works?: string;
  works_on?: string;
  still_works?: string;
  checked?: string;
  about?: string;
  pays?: string;
  note?: string;
  steps?: Array<string>;
  requirements?: Array<string>;
  video_url?: string;
  chapter?: number;
  reward?: number;
  repeatable?: boolean;
  solo?: boolean;
  platforms?: Array<string>;
  patched_in?: string;
};

export type Attrs_bug = {
  works?: string;
  works_on?: string;
  still_works?: string;
  checked?: string;
  about?: string;
  pays?: string;
  note?: string;
  steps?: Array<string>;
  requirements?: Array<string>;
  video_url?: string;
  chapter?: number;
  platforms?: Array<string>;
  workaround?: string;
  patched_in?: string;
};

export type Attrs_easter_egg = {
  steps?: Array<string>;
  requirements?: Array<string>;
  video_url?: string;
  chapter?: number;
  reference?: string;
};

export type Attrs_achievement = {
  points?: number;
  trophy?: string;
  hidden?: boolean;
  steps?: Array<string>;
  requirements?: Array<string>;
  video_url?: string;
};

/** An answer of an endpoint that serves one kind, with the attributes of that kind. */
export type OfKind<Answer, Kind extends string, Attrs> = Answer extends { data: Array<infer Item> }
  ? Omit<Answer, 'data'> & { data: Array<Omit<Item, 'kind' | 'attrs'> & { kind?: Kind; attrs?: Attrs }> }
  : Answer extends { data: infer Item } ? Omit<Answer, 'data'> & { data: Omit<Item, 'kind' | 'attrs'> & { kind?: Kind; attrs?: Attrs } } : never;

/** Every address of the API with its parameters and its answer. */
export interface Paths {
  /** List places */
  "/v1/places": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created, attrs.chapter. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "place", Attrs_place>;
  };
  /** Get one place */
  "/v1/places/{slug}": {
    params: {
      /** The slug of the place. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "place", Attrs_place>;
  };
  /** List vehicles */
  "/v1/vehicles": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created, attrs.acceleration, attrs.braking, attrs.chapter, attrs.handling, attrs.model_year, attrs.price, attrs.seats, attrs.storage, attrs.top_speed. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "vehicle", Attrs_vehicle>;
  };
  /** Get one vehicle */
  "/v1/vehicles/{slug}": {
    params: {
      /** The slug of the vehicle. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "vehicle", Attrs_vehicle>;
  };
  /** List weapons */
  "/v1/weapons": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created, attrs.accuracy, attrs.chapter, attrs.damage, attrs.fire_rate, attrs.magazine, attrs.price, attrs.range. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "weapon", Attrs_weapon>;
  };
  /** Get one weapon */
  "/v1/weapons/{slug}": {
    params: {
      /** The slug of the weapon. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "weapon", Attrs_weapon>;
  };
  /** List characters */
  "/v1/characters": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "character", Attrs_character>;
  };
  /** Get one character */
  "/v1/characters/{slug}": {
    params: {
      /** The slug of the character. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "character", Attrs_character>;
  };
  /** List missions */
  "/v1/missions": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created, attrs.chapter, attrs.order, attrs.players_max, attrs.players_min, attrs.reward. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "mission", Attrs_mission>;
  };
  /** Get one mission */
  "/v1/missions/{slug}": {
    params: {
      /** The slug of the mission. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "mission", Attrs_mission>;
  };
  /** List activities */
  "/v1/activities": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created, attrs.chapter, attrs.players_max, attrs.players_min, attrs.reward. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "activity", Attrs_activity>;
  };
  /** Get one activity */
  "/v1/activities/{slug}": {
    params: {
      /** The slug of the activity. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "activity", Attrs_activity>;
  };
  /** List businesses */
  "/v1/businesses": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created, attrs.income, attrs.price. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "business", Attrs_business>;
  };
  /** Get one business */
  "/v1/businesses/{slug}": {
    params: {
      /** The slug of the business. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "business", Attrs_business>;
  };
  /** List properties */
  "/v1/properties": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created, attrs.chapter, attrs.garage, attrs.income, attrs.price. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "property", Attrs_property>;
  };
  /** Get one property */
  "/v1/properties/{slug}": {
    params: {
      /** The slug of the property. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "property", Attrs_property>;
  };
  /** List collectibles */
  "/v1/collectibles": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created, attrs.chapter, attrs.number, attrs.reward, attrs.total. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "collectible", Attrs_collectible>;
  };
  /** Get one collectible */
  "/v1/collectibles/{slug}": {
    params: {
      /** The slug of the collectible. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "collectible", Attrs_collectible>;
  };
  /** List robberies */
  "/v1/robberies": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created, attrs.chapter, attrs.cooldown, attrs.crew, attrs.reward_max, attrs.reward_min. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "robbery", Attrs_robbery>;
  };
  /** Get one robbery */
  "/v1/robberies/{slug}": {
    params: {
      /** The slug of the robbery. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "robbery", Attrs_robbery>;
  };
  /** List safes */
  "/v1/safes": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created, attrs.chapter, attrs.cooldown, attrs.reward_max, attrs.reward_min. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "safe", Attrs_safe>;
  };
  /** Get one safe */
  "/v1/safes/{slug}": {
    params: {
      /** The slug of the safe. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "safe", Attrs_safe>;
  };
  /** List animals */
  "/v1/animals": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created, attrs.price. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "animal", Attrs_animal>;
  };
  /** Get one animal */
  "/v1/animals/{slug}": {
    params: {
      /** The slug of the animal. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "animal", Attrs_animal>;
  };
  /** List radio */
  "/v1/radio": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "radio", Attrs_radio>;
  };
  /** Get one radio */
  "/v1/radio/{slug}": {
    params: {
      /** The slug of the radio. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "radio", Attrs_radio>;
  };
  /** List cheats */
  "/v1/cheats": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "cheat", Attrs_cheat>;
  };
  /** Get one cheat */
  "/v1/cheats/{slug}": {
    params: {
      /** The slug of the cheat. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "cheat", Attrs_cheat>;
  };
  /** List glitches */
  "/v1/glitches": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created, attrs.chapter, attrs.reward. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "glitch", Attrs_glitch>;
  };
  /** Get one glitch */
  "/v1/glitches/{slug}": {
    params: {
      /** The slug of the glitch. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "glitch", Attrs_glitch>;
  };
  /** List tricks */
  "/v1/tricks": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created, attrs.chapter, attrs.reward. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "trick", Attrs_trick>;
  };
  /** Get one trick */
  "/v1/tricks/{slug}": {
    params: {
      /** The slug of the trick. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "trick", Attrs_trick>;
  };
  /** List bugs */
  "/v1/bugs": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created, attrs.chapter. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "bug", Attrs_bug>;
  };
  /** Get one bug */
  "/v1/bugs/{slug}": {
    params: {
      /** The slug of the bug. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "bug", Attrs_bug>;
  };
  /** List easter eggs */
  "/v1/easter-eggs": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created, attrs.chapter. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "easter_egg", Attrs_easter_egg>;
  };
  /** Get one easter egg */
  "/v1/easter-eggs/{slug}": {
    params: {
      /** The slug of the easter egg. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "easter_egg", Attrs_easter_egg>;
  };
  /** List achievements */
  "/v1/achievements": {
    params: {
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created, attrs.points. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityList, "achievement", Attrs_achievement>;
  };
  /** Get one achievement */
  "/v1/achievements/{slug}": {
    params: {
      /** The slug of the achievement. */
      slug: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: OfKind<EntityDetail, "achievement", Attrs_achievement>;
  };
  /** List entries of every kind */
  "/v1/entities": {
    params: {
      /** Only these kinds. Separate several values with a comma. Allowed: place, region, vehicle, weapon, character, mission, stranger, activity, business, property, collectible, robbery, safe, animal, item, brand, radio, cheat, glitch, trick, bug, easter_egg, achievement. */
      kind?: string | readonly string[];
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Only entries that contain these words. */
      q?: string;
      /** Sort order. One of: name, updated, created, attrs.acceleration, attrs.accuracy, attrs.braking, attrs.chapter, attrs.cooldown, attrs.crew, attrs.damage, attrs.fire_rate, attrs.garage, attrs.handling, attrs.income, attrs.magazine, attrs.model_year, attrs.number, attrs.order, attrs.players_max, attrs.players_min, attrs.points, attrs.population, attrs.price, attrs.range, attrs.reward, attrs.reward_max, attrs.reward_min, attrs.seats, attrs.storage, attrs.top_speed, attrs.total. Add a minus sign in front for descending order. Entries without a value come last. */
      sort?: string;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: EntityList;
  };
  /** Get one entry by id */
  "/v1/entities/{id}": {
    params: {
      /** The stable id of the entry. */
      id: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: EntityDetail;
  };
  /** Search entries and articles */
  "/v1/search": {
    params: {
      /** Words to look for. The last word may be incomplete. */
      q: string;
      /** Only these kinds. Separate several values with a comma. Allowed: place, region, vehicle, weapon, character, mission, stranger, activity, business, property, collectible, robbery, safe, animal, item, brand, radio, cheat, glitch, trick, bug, easter_egg, achievement. */
      kind?: string | readonly string[];
      /** Results in one page, 1 to 50. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
    };
    result: SearchList;
  };
  /** Points as GeoJSON */
  "/v1/map": {
    params: {
      /** Box in game metres: min_x,min_y,max_x,max_y. Default: the whole map. */
      bbox?: string;
      /** Only these kinds. Separate several values with a comma. Allowed: place, region, vehicle, weapon, character, mission, stranger, activity, business, property, collectible, robbery, safe, animal, item, brand, radio, cheat, glitch, trick, bug, easter_egg, achievement. */
      kind?: string | readonly string[];
      /** Only these categories, separated by commas. */
      category?: string | readonly string[];
      /** Only this region, by id or slug. */
      region?: string;
      /** Only these statuses. Removed entries are left out unless you ask for them. Separate several values with a comma. Allowed: verified, reported, disputed, patched, removed. */
      status?: string | readonly string[];
      /** Results in one page, 1 to 20000. */
      limit?: number;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
    };
    result: FeatureCollection;
  };
  /** Entries around a position, nearest first */
  "/v1/nearby": {
    params: {
      /** Position east in game metres. */
      x: number;
      /** Position north in game metres. */
      y: number;
      /** Search radius in game metres, 1 to 5000. */
      radius?: number;
      /** Only these kinds. Separate several values with a comma. Allowed: place, region, vehicle, weapon, character, mission, stranger, activity, business, property, collectible, robbery, safe, animal, item, brand, radio, cheat, glitch, trick, bug, easter_egg, achievement. */
      kind?: string | readonly string[];
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Set to true to include story spoilers. By default an entity marked as a spoiler keeps its name and hides its texts, attributes, media and relations. */
      spoilers?: boolean;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: NearbyList;
  };
  /** News, newest first */
  "/v1/news": {
    params: {
      /** true for items announced by the publisher, false for all others. */
      official?: boolean;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: ArticleList;
  };
  /** Game updates, newest first */
  "/v1/patches": {
    params: {
      /** true for items announced by the publisher, false for all others. */
      official?: boolean;
      /** Results in one page, 1 to 100. */
      limit?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Language of names and texts: en, es, pt, de, fr, ru. A text without a translation comes back in English. */
      lang?: string;
      /** Return only these fields, separated by commas. The id is always included. Single attributes work too, for example attrs.price. */
      fields?: string | readonly string[];
    };
    result: ArticleList;
  };
  /** What changed since a change id, oldest first */
  "/v1/changes": {
    params: {
      /** Return changes after this change id. */
      since?: number;
      /** The next_cursor of the previous page. Keep the other parameters the same. */
      cursor?: string;
      /** Results in one page, 1 to 500. */
      limit?: number;
    };
    result: ChangeList;
  };
  /** Entry counts and the time of the last check */
  "/v1/status": {
    params: Record<string, never>;
    result: Status;
  };
}
