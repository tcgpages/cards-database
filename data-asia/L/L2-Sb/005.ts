import { Card } from "../../../interfaces"
import Set from "../L2-Sb"

const card: Card = {
	set: Set,
	name: { ja: "ヤミカラス" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "よる すがたを みかけると ふきつなことが おきると しんじられ いみきらわれている ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おどろかす" },
			damage: 10,
			cost: ["Darkness"],
			effect: { ja: "コインを1回投げオモテなら、相手の手札から、オモテを見ないでカードを1枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669088 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669088,
				tcgplayer: 611144,
			},
		},
	],
	rarity: "None",
	dexId: [198],
}

export default card
