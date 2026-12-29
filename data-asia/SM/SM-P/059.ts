import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ニャビー" },
	illustrator: "Nakano Satoshi",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "毛づくろいで お腹に 溜まった 抜け毛を 燃やして 火を 吹く。 毛の 吐きかたで 炎も 変化。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほのおのキバ" },
			damage: 10,
			cost: ["Fire", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598136,
				cardmarket: 468664,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [725],
}

export default card
