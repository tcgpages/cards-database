import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "カラカラ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "しにわかれた ははおやを おもいだし ないてしまうとき あたまに かぶった ホネが からからと おとを たてる。" },
	stage: "Basic",
	level: 16,

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ほねブーメラン" },
			damage: "20×",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698493 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698493 },
		},
	],
	rarity: "Common",
	dexId: [104],
}

export default card
