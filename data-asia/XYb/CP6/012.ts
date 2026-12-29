import { Card } from "../../../interfaces"
import Set from "../CP6"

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
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562468,
				tcgplayer: 606086,
			},
		},
	],
	rarity: "Double rare",
	dexId: [6],
}

export default card
