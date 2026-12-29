import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "マリルリ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "長い 耳は 優れた センサー。 水の中の 音を ききわけて なにが 動いているのか わかる。" },
	stage: "Stage1",
	evolveFrom: { ja: "マリル" },

	attacks: [
		{
			name: { ja: "みずにもぐる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×40ダメージぶん、このポケモンのHPを回復する。" },
		},
		{
			name: { ja: "アクアソニック" },
			damage: 70,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568554,
				tcgplayer: 601546,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568554,
				tcgplayer: 601546,
			},
		},
	],
	rarity: "Common",
	dexId: [184],
}

export default card
