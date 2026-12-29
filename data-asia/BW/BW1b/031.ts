import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "メグロコ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "砂の 中に 潜り 目と 鼻を 外に 出して 移動する。 黒い 膜が 目を 守る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すなじごく" },
			damage: 10,
			cost: ["Fighting"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
		{
			name: { ja: "かみつく" },
			damage: 30,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569965,
				tcgplayer: 600880,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569965,
				tcgplayer: 600880,
			},
		},
	],
	rarity: "Common",
	dexId: [551],
}

export default card
