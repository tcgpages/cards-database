import { Card } from "../../../interfaces"
import Set from "../DPt-GBhi"

const card: Card = {
	set: Set,
	name: { ja: "ズバット" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "くちからだす ちょうおんぱの はんしゃで まわりの ようすや じぶんの いばしょを しらべている。" },
	stage: "Basic",
	level: 6,

	attacks: [
		{
			name: { ja: "クイックターン" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678465,
				tcgplayer: 608962,
			},
		},
	],
	rarity: "None",
	dexId: [41],
}

export default card
