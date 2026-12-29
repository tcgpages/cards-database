import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "モココ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "ふかふかの 体毛は 電気を  ためやすいが ゴムのような 皮膚の  おかげで 自分は しびれない。" },
	stage: "Stage1",
	evolveFrom: { ja: "メリープ" },

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 20,
			cost: ["Lightning"],
		},
		{
			name: { ja: "エレキボール" },
			damage: 50,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 761040,
				tcgplayer: 593382,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [180],
}

export default card
