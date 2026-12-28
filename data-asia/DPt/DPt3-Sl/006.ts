import { Card } from "../../../interfaces"
import Set from "../DPt3-Sl"

const card: Card = {
	set: Set,
	name: { ja: "ヤミラミG" },
	illustrator: "Yusuke Ishikawa",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],
	stage: "Basic",
	level: 58,

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: [],
		},
		{
			name: { ja: "おどろかす" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手の手札から、オモテを見ないでカードを1枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
	],

	weaknesses: [],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 676458 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676458 },
		},
	],
	rarity: "None",
	dexId: [302],
	suffix: "SP",
}

export default card
