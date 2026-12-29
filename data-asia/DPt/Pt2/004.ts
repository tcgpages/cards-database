import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "タネボー" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "かたくなる" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージが「40」以下なら、自分はそのダメージを受けない。" },
		},
		{
			name: { ja: "おどろかす" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手の手札から、オモテを見ないでカードを1枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678084,
				tcgplayer: 607159,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678084,
				tcgplayer: 607159,
			},
		},
	],
	rarity: "Common",
	dexId: [273],
}

export default card
