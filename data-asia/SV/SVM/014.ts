import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "アチャモ" },
	illustrator: "OKACHEKE",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "お腹に 炎を 燃やす 袋を 持っているので 抱きしめると 湯たんぽのように 温かい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 30,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801241,
				tcgplayer: 630168,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [255],
}

export default card
