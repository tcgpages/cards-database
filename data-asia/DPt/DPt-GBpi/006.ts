import { Card } from "../../../interfaces"
import Set from "../DPt-GBpi"

const card: Card = {
	set: Set,
	name: { ja: "ロトム" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "でんきのような からだは いちぶの きかいに はいりこむことが できる。 そして そのからだで いたずらする。" },
	stage: "Basic",
	level: 40,

	attacks: [
		{
			name: { ja: "ほうでん" },
			damage: "40×",
			cost: ["Lightning"],
			effect: { ja: "自分の雷エネルギーをすべてトラッシュし、トラッシュしたエネルギーの枚数ぶんコインを投げ、オモテ×40ダメージ。" },
		},
		{
			name: { ja: "さわぐ" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678419,
				tcgplayer: 608978,
			},
		},
	],
	rarity: "None",
	dexId: [479],
}

export default card
