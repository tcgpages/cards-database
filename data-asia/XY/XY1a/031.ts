import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ドッコラー" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "いつも 角材を 抱えている。 建築 現場に 現れて 工事を 手伝う ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶんなぐる" },
			damage: "20+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564521,
				tcgplayer: 603109,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564521,
				tcgplayer: 603109,
			},
		},
	],
	rarity: "Common",
	dexId: [532],
}

export default card
