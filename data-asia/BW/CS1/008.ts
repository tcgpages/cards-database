import { Card } from "../../../interfaces"
import Set from "../CS1"

const card: Card = {
	set: Set,
	name: { ja: "メグロコ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "砂の 中に 潜り 目と 鼻を 外に 出して 移動する。 黒い 膜が 目を 守る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すなじごく" },
			damage: 30,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 604654,
				cardmarket: 569851,
			},
		},
	],
	rarity: "None",
	dexId: [551],
}

export default card
