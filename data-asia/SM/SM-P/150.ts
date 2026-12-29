import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "イワンコ" },
	illustrator: "Hideki Ishikawa",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],

	description: { ja: "育つに つれて 気性は 荒く 攻撃的に なる。 持て余して 捨てる トレーナーも 少なくない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598227,
				cardmarket: 469269,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [744],
}

export default card
