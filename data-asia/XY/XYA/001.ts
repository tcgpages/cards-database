import { Card } from "../../../interfaces"
import Set from "../XYA"

const card: Card = {
	set: Set,
	name: { ja: "リザードンEX" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 180,
	types: ["Fire"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "つばさでうつ" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "かえんばく" },
			damage: 150,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「かえんばく」を使えない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564281,
				tcgplayer: 605092,
			},
		},
	],
	rarity: "None",
	dexId: [6],
}

export default card
