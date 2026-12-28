import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "サンド" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "水気を 嫌い 乾燥地に 深い穴を 掘って 生活する。 一瞬で 体を まるめる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダブルひっかき" },
			damage: "10×",
			cost: ["Fighting"],
			effect: { ja: "コインを2回投げ、オモテの数×10ダメージ。" },
		},
		{
			name: { ja: "すなじごく" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563349,
				tcgplayer: 604039,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563349 },
		},
	],
	rarity: "Common",
	dexId: [27],
}

export default card
