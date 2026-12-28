import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ロコン" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "子供だが ６本の 尻尾が 美しい。 成長すると さらに 尻尾が 増える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほえる" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "かじる" },
			damage: 10,
			cost: ["Fire"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563846,
				tcgplayer: 603719,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563846 },
		},
	],
	rarity: "Common",
	dexId: [37],
}

export default card
