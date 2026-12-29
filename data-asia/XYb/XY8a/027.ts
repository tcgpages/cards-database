import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "コロモリ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "コロモリの 鼻を 押しつけた ところに ハート形の 跡がつくと いいことが 起こると 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かぎわける" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のトラッシュから好きなカードを1枚選び、相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "サイコショット" },
			damage: 10,
			cost: ["Psychic"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563345,
				tcgplayer: 604055,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563345 },
		},
	],
	rarity: "Common",
	dexId: [527],
}

export default card
