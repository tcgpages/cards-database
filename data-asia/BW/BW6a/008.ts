import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "モンメン" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "集団で いると 落ち着くのか 仲間を みつけると くっついて いつのまにか 雲のように なる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568544,
				tcgplayer: 601552,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568544,
				tcgplayer: 601552,
			},
		},
	],
	rarity: "Common",
	dexId: [546],
}

export default card
