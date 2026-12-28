import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "シキジカ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "季節の 変わり目に なると 体毛と においが 変化する。 季節を 告げる ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ともだちをさがす" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からポケモンを1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562864,
				tcgplayer: 605420,
			},
		},
	],
	rarity: "None",
	dexId: [585],
}

export default card
