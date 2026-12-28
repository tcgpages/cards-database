import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "イワーク" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],
	stage: "Basic",
	level: 25,

	attacks: [
		{
			name: { ja: "かたくなる" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージが「40」以下なら、自分はそのダメージを受けない。" },
		},
		{
			name: { ja: "しめつける" },
			damage: 30,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690612,
				tcgplayer: 608195,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690612,
				tcgplayer: 608195,
			},
		},
	],
	rarity: "Common",
	dexId: [95],
}

export default card
