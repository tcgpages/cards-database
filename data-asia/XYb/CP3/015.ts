import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "ジラーチ" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "星の瞬き。 恋の行く先。 願いをかなえる 夜空のきせき。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねがいごと" },
			cost: ["Psychic"],
			effect: { ja: "自分の山札から好きなカードを1枚選び、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "ハートサイン" },
			damage: 50,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563130 },
		},
	],
	rarity: "Uncommon",
	dexId: [385],
}

export default card
