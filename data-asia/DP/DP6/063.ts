import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "スカンプー" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],
	stage: "Basic",
	level: 18,

	attacks: [
		{
			name: { ja: "かじってにげる" },
			damage: 10,
			cost: ["Darkness"],
			effect: { ja: "自分を自分のベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "ダブルひっかき" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690622,
				tcgplayer: 608226,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690622,
				tcgplayer: 608226,
			},
		},
	],
	rarity: "Common",
	dexId: [434],
}

export default card
