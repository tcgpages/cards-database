import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "エイパム" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "力強い 尻尾だけで 木の枝に ぶら下がって 体を 支えることが できる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いじくりまわす" },
			cost: ["Colorless"],
			effect: { ja: "相手の山札を上から3枚見て、好きな順番に入れ替えて、山札の上にもどす。" },
		},
		{
			name: { ja: "しっぽパンチ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562662,
				tcgplayer: 603205,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562662,
				tcgplayer: 603205,
			},
		},
	],
	rarity: "Common",
	dexId: [190],
}

export default card
