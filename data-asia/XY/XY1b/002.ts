import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "コクーン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "自分では ほとんど 動けないが 危ないときは 硬くなって 身を守っているようだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビードル" },

	attacks: [
		{
			name: { ja: "かたくなる" },
			cost: ["Grass"],
			effect: { ja: "次の相手の番、このポケモンは「60」以下のワザのダメージを受けない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564429,
				tcgplayer: 603174,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564429,
				tcgplayer: 603174,
			},
		},
	],
	rarity: "Common",
	dexId: [14],
}

export default card
