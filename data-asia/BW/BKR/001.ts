import { Card } from "../../../interfaces"
import Set from "../BKR"

const card: Card = {
	set: Set,
	name: { ja: "ガーディ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "忠実な 性格の ポケモン。 トレーナーの 命令が あるまでは 一歩も 動かない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かえん" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604686,
				cardmarket: 569383,
			},
		},
	],
	rarity: "None",
	dexId: [58],
}

export default card
