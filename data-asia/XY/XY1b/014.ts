import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "カメックスEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Water"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "こうそくスピン" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。その後、相手は相手自身のバトルポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "スプラッシュボム" },
			damage: 120,
			cost: ["Water", "Water", "Water"],
			effect: { ja: "コインを1回投げウラなら、このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564441,
				tcgplayer: 603149,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564441,
				tcgplayer: 603149,
			},
		},
	],
	rarity: "Double rare",
	dexId: [9],
}

export default card
