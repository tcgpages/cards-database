import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ブーバー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],
	stage: "Basic",
	level: 28,

	attacks: [
		{
			name: { ja: "えんまく" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手は、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "ひばな" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分の炎エネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677542,
				tcgplayer: 607380,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677542,
				tcgplayer: 607380,
			},
		},
	],
	rarity: "Common",
	dexId: [126],
}

export default card
