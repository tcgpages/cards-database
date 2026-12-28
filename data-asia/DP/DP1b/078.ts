import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "カバルドン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: { ja: "たいないに ためた すなを からだの あなから ふきあげて きょだいな たつまきを つくり こうげきする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒポポタス" },
	level: 45,

	attacks: [
		{
			name: { ja: "かんですいこむ" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
		{
			name: { ja: "すなをはきだす" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このワザを受けた相手が受けるワザによるダメージは、「+40」される。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Rare",
	dexId: [450],
}

export default card
