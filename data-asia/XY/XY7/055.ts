import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "モンメン" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 40,
	types: ["Fairy"],

	description: { ja: "集団で いると 落ち着くのか 仲間を みつけると くっついて いつのまにか 雲のように なる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "わたぶとん" },
			damage: 10,
			cost: ["Fairy"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563567,
				tcgplayer: 603911,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563567,
				tcgplayer: 603911,
			},
		},
	],
	rarity: "Common",
	dexId: [546],
}

export default card
