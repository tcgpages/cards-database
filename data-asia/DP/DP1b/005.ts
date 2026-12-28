import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "マユルド" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "マユの なかは おんどが たかい。そのなかで ぜんしんの さいぼうが しんかの エネルギーを つくりだす。" },
	stage: "Stage1",
	evolveFrom: { ja: "ケムッソ" },
	level: 8,

	attacks: [
		{
			name: { ja: "かたくなる" },
			cost: ["Grass"],
			effect: { ja: "次の相手の番、自分の受けるワザによるダメージが「30」以下なら、自分はそのダメージを受けない。" },
		},
		{
			name: { ja: "ねばるいと" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [268],
}

export default card
