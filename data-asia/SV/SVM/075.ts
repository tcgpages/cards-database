import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ニューラ" },
	illustrator: "Kurata So",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "ずる賢く １匹が 親を 誘き寄せ もう１匹が タマゴを 取るという チームプレーも 見せる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ツメできりさく" },
			damage: 20,
			cost: ["Darkness"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801318,
				tcgplayer: 630229,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [215],
}

export default card
