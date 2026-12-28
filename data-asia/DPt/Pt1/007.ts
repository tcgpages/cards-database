import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ハスブレロ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ハスボー" },
	level: 30,

	attacks: [
		{
			name: { ja: "じゃまする" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手の手札を見て、カードを1枚選ぶ。その後、そのカードを相手の山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "ひっぱたく" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678589,
				tcgplayer: 607029,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678589,
				tcgplayer: 607029,
			},
		},
	],
	rarity: "Common",
	dexId: [271],
}

export default card
