import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ノノクラゲ" },
	illustrator: "osare",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "メノクラゲに 似ているが まったく 別の 種類。 脚は 細いが 走りだせば 時速５０キロになる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しるをとばす" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801313,
				tcgplayer: 630224,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [948],
}

export default card
