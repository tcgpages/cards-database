import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "スコルピ" },
	illustrator: "Sachiko Adachi",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "しゅうねん" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
		{
			name: { ja: "きけんなツメ" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。ウラなら、相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690569,
				tcgplayer: 608219,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690569,
				tcgplayer: 608219,
			},
		},
	],
	rarity: "Common",
	dexId: [451],
}

export default card
