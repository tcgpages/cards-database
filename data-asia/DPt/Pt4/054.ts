import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ノズパス" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "かたくなる" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージが「30」以下なら、自分はそのダメージを受けない。" },
		},
		{
			name: { ja: "はねとばす" },
			damage: "20+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676187,
				tcgplayer: 607698,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676187,
				tcgplayer: 607698,
			},
		},
	],
	rarity: "Common",
	dexId: [299],
}

export default card
