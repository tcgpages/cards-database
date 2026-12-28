import { Card } from "../../../interfaces"
import Set from "../SM0"

const card: Card = {
	set: Set,
	name: { ja: "ニャビー" },
	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "毛づくろいで お腹に 溜まった 抜け毛を 燃やして 火を 吹く。 毛の 吐きかたで 炎も 変化。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かえん" },
			damage: 30,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576607 },
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [725],
}

export default card
