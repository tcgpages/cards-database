import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ポニータ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "けとばす" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "こうそくいどう" },
			damage: 20,
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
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
				cardmarket: 690572,
				tcgplayer: 608202,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690572,
				tcgplayer: 608202,
			},
		},
	],
	rarity: "Common",
	dexId: [77],
}

export default card
