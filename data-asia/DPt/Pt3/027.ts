import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ミズゴロウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],
	stage: "Basic",
	level: 6,

	attacks: [
		{
			name: { ja: "どろあそび" },
			damage: "10+",
			cost: ["Water"],
			effect: { ja: "自分のエネルギーの数が、相手のエネルギーの数より少ないなら、10ダメージを追加。" },
		},
		{
			name: { ja: "なみのり" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 677566 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677566 },
		},
	],
	rarity: "Common",
	dexId: [258],
}

export default card
