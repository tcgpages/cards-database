import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ウソッキー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "きの ふりをして みちばたに たっているが あめが ふってくると いつのまにか すがたを けす。" },
	stage: "Basic",
	level: "25",

	attacks: [
		{
			name: { ja: "じたばた" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージ。" },
		},
		{
			name: { ja: "ウッドハンマー" },
			damage: 50,
			cost: ["Fighting", "Fighting"],
			effect: { ja: "自分にも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690685,
				tcgplayer: 609368,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690685,
				tcgplayer: 609368,
			},
		},
	],
	rarity: "None",
	dexId: [185],
}

export default card
