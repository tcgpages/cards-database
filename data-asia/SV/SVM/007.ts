import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "チュリネ" },
	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "たまに 葉っぱを トリミングすると 丸々とした 立派な 姿に 育っていくのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "リーフステップ" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801234,
				tcgplayer: 630161,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [548],
}

export default card
