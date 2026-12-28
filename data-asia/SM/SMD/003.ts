import { Card } from "../../../interfaces"
import Set from "../SMD"

const card: Card = {
	set: Set,
	name: { ja: "ドヒドイデ" },
	illustrator: "Yasuda Shuhei",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "１２本の足で 海底を はう。 ドヒドイデの はったあとには サニーゴのカスが 散らばっている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒドイデ" },

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "どくづき" },
			damage: 70,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 561344,
				tcgplayer: 598632,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [748],
}

export default card
