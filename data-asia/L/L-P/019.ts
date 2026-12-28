import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "よわった なかまの ピカチュウに でんきをながし ショックをあたえて げんきを わけることも ある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "じゅうでん" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札の雷エネルギーを1枚、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "10まんボルト" },
			damage: 100,
			cost: ["Lightning", "Lightning", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608558,
				cardmarket: 566095,
			},
		},
	],
	rarity: "Promo",
	dexId: [25],
}

export default card
