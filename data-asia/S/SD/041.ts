import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ブルー" },
	illustrator: "otumami",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "見た目と 違って 臆病なので 他の こいぬポケモンと 一緒に すると いじめられることも ある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "するどいキバ" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481899,
				tcgplayer: 594948,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [209],
}

export default card
