import { Card } from "../../../interfaces"
import Set from "../HS+"

const card: Card = {
	set: Set,
	name: { ja: "コロモリ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "暗い 森や 洞穴で 暮らす。 鼻の 穴から 超音波を 出して あたりの 様子を 探る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねんりき" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 569878 },
		},
	],
	rarity: "None",
	dexId: [527],
}

export default card
