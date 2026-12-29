import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "チャーレム" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "ヨガの 修行で 鍛えられた サイコパワーで 相手の 動きを 予測する ことが できるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "アサナン" },

	attacks: [
		{
			name: { ja: "ヨガパワー" },
			cost: ["Fighting"],
			effect: { ja: "ダメカン4個を、相手のポケモンに好きなようにのせる。" },
		},
		{
			name: { ja: "ふうしゃげり" },
			damage: 60,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563869,
				tcgplayer: 603681,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563869,
				tcgplayer: 603681,
			},
		},
	],
	rarity: "Rare",
	dexId: [308],
}

export default card
