import { Card } from "../../../interfaces"
import Set from "../DPt-EPp"

const card: Card = {
	set: Set,
	name: { ja: "ケンタロス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "えものに ねらいを さだめると いっちょくせんに とっしんする。 あらっぽい せいかくで ゆうめい。" },
	stage: "Basic",
	level: 23,

	attacks: [
		{
			name: { ja: "みせつける" },
			cost: [],
			effect: { ja: "自分の山札の基本エネルギーを1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "とっしん" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678479 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678479,
				tcgplayer: 609062,
			},
		},
	],
	rarity: "None",
	dexId: [128],
}

export default card
