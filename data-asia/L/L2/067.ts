import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ライコウ&スイクンLEGEND" },
	illustrator: "Shinji Higuchi & Noriko Takaya",
	category: "Pokemon",
	hp: 160,
	types: ["Lightning", "Water"],
	stage: "Basic",
	suffix: "Legend",

	attacks: [
		{
			name: { ja: "らいでんのやり" },
			damage: 150,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンにも50ダメージ。このポケモンへのダメージは、弱点の計算をしない。" },
		},
		{
			name: { ja: "オーロラゲイン" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「50」回復する。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }, { type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669069 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 669069,
				tcgplayer: 608861,
			},
		},
	],
	rarity: "LEGEND",
	dexId: [243, 245],
}

export default card
