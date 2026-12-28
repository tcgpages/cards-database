import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "タネボー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひとやすみ" },
			cost: ["Colorless"],
			effect: { ja: "自分のダメージカウンターを2個とりのぞく。" },
		},
		{
			name: { ja: "ダブルスピン" },
			damage: "20×",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 765676,
				tcgplayer: 609240,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765676 },
		},
	],
	rarity: "Common",
	dexId: [273],
}

export default card
