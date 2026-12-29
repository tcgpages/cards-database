import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ペリッパー" },
	illustrator: "Nelnal",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "くちばしの 中に 子どもを 入れて 守っている。 波の 穏やかな 日は 海に 浮かんで ひと休み。" },
	stage: "Stage1",
	evolveFrom: { ja: "キャモメ" },

	attacks: [
		{
			name: { ja: "はきだす" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "スピードひこう" },
			damage: 70,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801260,
				tcgplayer: 630187,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [279],
}

export default card
