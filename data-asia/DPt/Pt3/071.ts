import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ドードー" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "とっしん" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677622,
				tcgplayer: 607376,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677622,
				tcgplayer: 607376,
			},
		},
	],
	rarity: "Common",
	dexId: [84],
}

export default card
