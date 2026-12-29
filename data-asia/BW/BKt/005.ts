import { Card } from "../../../interfaces"
import Set from "../BKt"

const card: Card = {
	set: Set,
	name: { ja: "ダンゴロ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "１００年前の 大地震のときに 地割れから 発見された。 体内に エネルギーコアを 持つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "とつげき" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 605017,
				cardmarket: 569820,
			},
		},
	],
	rarity: "None",
	dexId: [524],
}

export default card
