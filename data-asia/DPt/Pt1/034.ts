import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "メリープ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "ちいさなおつかい" },
			cost: [],
			effect: { ja: "自分の山札の基本エネルギーを1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "ふくらむ" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージは、「-10」される。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678620,
				tcgplayer: 607031,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678620 },
		},
	],
	rarity: "Common",
	dexId: [179],
}

export default card
