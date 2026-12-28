import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ダゲキ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "帯を 締めると 気合いが 入り パンチの 破壊力が 増す。 修業を ジャマされると 怒る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みがまえる" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "からてチョップ" },
			damage: "70-",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージぶん、このワザのダメージは小さくなる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569105,
				tcgplayer: 601506,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569105 },
		},
	],
	rarity: "Common",
	dexId: [539],
}

export default card
