import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "エネコ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "動くものを つい 追ってしまう。 自分の 尻尾を 追いかけて 同じ 場所を グルグル 回る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いやしのすず" },
			cost: ["Colorless"],
			effect: { ja: "自分のポケモン全員のHPを、それぞれ「10」回復する。" },
		},
		{
			name: { ja: "しっぽではたく" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564475,
				tcgplayer: 603192,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564475,
				tcgplayer: 603192,
			},
		},
	],
	rarity: "Common",
	dexId: [300],
}

export default card
