import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ラッタ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "のびつづける まえばを けずるため かたい ものを かじる しゅうせい。 ブロックべいも かじって こわす。" },
	stage: "Stage1",
	evolveFrom: { ja: "コラッタ" },
	level: 29,

	attacks: [
		{
			name: { ja: "かじりつくす" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、60ダメージを追加。" },
		},
		{
			name: { ja: "ふいうち" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "自分に悪エネルギーがついているなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698873,
				tcgplayer: 605961,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698873,
				tcgplayer: 605961,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [20],
}

export default card
