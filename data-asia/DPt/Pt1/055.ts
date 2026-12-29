import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ズガイドス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "ずがいの化石" },
	level: 27,

	attacks: [
		{
			name: { ja: "いわくだき" },
			damage: "20+",
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
		{
			name: { ja: "つきくずす" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "のぞむなら、場の「スタジアム」をトラッシュしてよい。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678643,
				tcgplayer: 607092,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678643,
				tcgplayer: 607092,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [408],
}

export default card
