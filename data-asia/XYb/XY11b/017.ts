import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "メリープ" },
	illustrator: "Eri Yamaki",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "ふかふかの 体毛は 空気を たくさん 含んで 夏は 涼しく 冬は 温かいのが 特徴。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんじは" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562576,
				tcgplayer: 603295,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562576 },
		},
	],
	rarity: "Common",
	dexId: [179],
}

export default card
