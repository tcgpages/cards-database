import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ニャース" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "元々 アローラには いなかったが 人の 手で 増えたのち 野生化。 ズル賢くて プライドが 高い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みだれひっかき" },
			damage: "10×",
			cost: [],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564943,
				tcgplayer: 599281,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [52],
}

export default card
