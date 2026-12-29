import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ヤルキモノ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ナマケロ" },
	level: 28,

	attacks: [
		{
			name: { ja: "とつげき" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分にも10ダメージ。" },
		},
		{
			name: { ja: "やりかえす" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分にダメージカウンターがのっているなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678673,
				tcgplayer: 607110,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678673,
				tcgplayer: 607110,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [288],
}

export default card
