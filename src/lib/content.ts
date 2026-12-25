export const BASE_PATH = "/Christmas-eve-repository";

export function assetPath(path: string) {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}

export const ALBUM_PHOTOS = [
  { src: assetPath("/album/01_memaw_warm_smile.jpg"), file: "01_memaw_warm_smile.jpg", caption: "Memaw’s warm smile" },
  { src: assetPath("/album/02_memaw_gentle_smile.jpg"), file: "02_memaw_gentle_smile.jpg", caption: "Memaw’s gentle smile" },
  { src: assetPath("/album/03_memaw_christmas_storybook.jpg"), file: "03_memaw_christmas_storybook.jpg", caption: "Memaw and the Christmas storybook" },
  { src: assetPath("/album/04_memaw_reading_with_grandkids.jpg"), file: "04_memaw_reading_with_grandkids.jpg", caption: "Memaw reading with the grandkids" },
  { src: assetPath("/album/05_memaw_with_family_storytime.jpg"), file: "05_memaw_with_family_storytime.jpg", caption: "Memaw with family at storytime" },
  { src: assetPath("/album/06_sherry_and_uncle_craig.jpg"), file: "06_sherry_and_uncle_craig.jpg", caption: "Sherry and Uncle Craig" },
  { src: assetPath("/album/07_terri_warm_smile.jpg"), file: "07_terri_warm_smile.jpg", caption: "Terri’s warm smile" },
  { src: assetPath("/album/08_billy_smith_smile.jpg"), file: "08_billy_smith_smile.jpg", caption: "Billy Smith" },
  { src: assetPath("/album/09_terri_with_family_on_couch.jpg"), file: "09_terri_with_family_on_couch.jpg", caption: "Terri with family on the couch" },
  { src: assetPath("/album/10_family_gathered_in_living_room.jpg"), file: "10_family_gathered_in_living_room.jpg", caption: "Family gathered in the living room" },
  { src: assetPath("/album/11_terri_with_grandkids_and_gifts.jpg"), file: "11_terri_with_grandkids_and_gifts.jpg", caption: "Terri with grandkids and gifts" },
  { src: assetPath("/album/12_christmas_presents_around_the_room.jpg"), file: "12_christmas_presents_around_the_room.jpg", caption: "Christmas presents around the room" },
  { src: assetPath("/album/13_memaw_terri_and_grandkids.jpg"), file: "13_memaw_terri_and_grandkids.jpg", caption: "Memaw, Terri, and the grandkids" },
  { src: assetPath("/album/14_grandkids_showing_christmas_gifts.jpg"), file: "14_grandkids_showing_christmas_gifts.jpg", caption: "Grandkids showing Christmas gifts" },
  { src: assetPath("/album/15_kids_with_memaw_christmas_candid.jpg"), file: "15_kids_with_memaw_christmas_candid.jpg", caption: "Kids with Memaw" },
  { src: assetPath("/album/16_festive_glasses_and_a_hug.jpg"), file: "16_festive_glasses_and_a_hug.jpg", caption: "Festive glasses and a hug" },
  { src: assetPath("/album/17_elf_on_the_shelf_smiles.jpg"), file: "17_elf_on_the_shelf_smiles.jpg", caption: "Elf on the Shelf smiles" },
  { src: assetPath("/album/18_family_opening_presents_together.jpg"), file: "18_family_opening_presents_together.jpg", caption: "Family opening presents together" },
  { src: assetPath("/album/19_let_it_snow_gift_moment.jpg"), file: "19_let_it_snow_gift_moment.jpg", caption: "Let it snow gift moment" },
  { src: assetPath("/album/20_morning_gifts_with_family.jpg"), file: "20_morning_gifts_with_family.jpg", caption: "Morning gifts with family" },
] as const;

export const ARCHIVE_PHOTOS = [
  {
    src: assetPath("/stills/vintage_bill_peggy.jpg"),
    file: "vintage_bill_peggy.jpg",
    caption: "Bill & Peggy Smith",
  },
  {
    src: assetPath("/stills/vintage_sailor_bill.jpg"),
    file: "vintage_sailor_bill.jpg",
    caption: "Bill Smith in the Navy",
  },
  {
    src: assetPath("/stills/vintage_siblings.jpg"),
    file: "vintage_siblings.jpg",
    caption: "Terri, Billy & Sherry",
  },
] as const;

export const CAST = [
  {
    name: "Peggy Smith",
    honorific: "“Memaw”",
    photo: assetPath("/album/01_memaw_warm_smile.jpg"),
    role: "Memaw",
    bio: "66 years of Christmas Eve, married Bill in 1960, 6 grandchildren and 6 great-grandchildren.",
  },
  {
    name: "Terri",
    honorific: "Grandma",
    photo: assetPath("/album/07_terri_warm_smile.jpg"),
    role: "Family",
    bio: "Peggy's daughter, Grandma, Sherry's twin sister, and Billy's older sister.",
  },
  {
    name: "Sherry & Uncle Craig",
    honorific: "“She-She”",
    photo: assetPath("/album/06_sherry_and_uncle_craig.jpg"),
    role: "Married 36 years",
    bio: "Married 36 years, keeping the “Happy Birthday, Jesus” cake tradition alive.",
  },
  {
    name: "Billy Smith",
    honorific: "Son of Bill & Peggy",
    photo: assetPath("/album/08_billy_smith_smile.jpg"),
    role: "Family",
    bio: "Son of Bill & Peggy, legend of the freezing-rain Christmas Eve swing-set assembly.",
  },
] as const;

export const REACTIONS = [
  { id: "heart", emoji: "❤️", label: "Love" },
  { id: "tree", emoji: "🎄", label: "Christmas" },
  { id: "tear", emoji: "🥹", label: "Touched" },
  { id: "cheers", emoji: "🥂", label: "Cheers" },
] as const;

export type ReactionId = (typeof REACTIONS)[number]["id"];
