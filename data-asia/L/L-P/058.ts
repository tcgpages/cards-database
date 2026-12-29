import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ラプラス" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "ひとを せなかにのせて うみをいく。 きげんがいいと きれいな なきごえで うたうことも あるらしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おむかえ" },
			cost: ["Water"],
			effect: { ja: "自分のトラッシュの「サポーター」を1枚、相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "なみのり" },
			damage: 40,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608597,
				cardmarket: 566198,
			},
		},
	],
	rarity: "Promo",
	dexId: [131],
}

export default card
