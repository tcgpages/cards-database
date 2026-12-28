import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "トサキント" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],
	stage: "Basic",
	level: 7,

	attacks: [
		{
			name: { ja: "じたばた" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージ。" },
		},
		{
			name: { ja: "みだれづき" },
			damage: "10×",
			cost: ["Water"],
			effect: { ja: "コインを3回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677562,
				tcgplayer: 607378,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677562,
				tcgplayer: 607378,
			},
		},
	],
	rarity: "Common",
	dexId: [118],
}

export default card
