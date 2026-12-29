import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "モトトカゲ" },
	illustrator: "AKIRA EGAWA",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "大昔から 人を 背中に 乗せていたらしい。 １万年前の 壁画に 様子が 描かれている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とつげき" },
			damage: 70,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801367,
				tcgplayer: 630278,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [967],
}

export default card
