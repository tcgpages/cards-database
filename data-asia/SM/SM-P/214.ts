import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "たくさんの ピカチュウを 集め 発電所を 造る 計画が 最近 発表 された。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しっぽではたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "でんきショック" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598291,
				cardmarket: 469629,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [25],
}

export default card
