import { Card } from "../../../interfaces"
import Set from "../SEF"

const card: Card = {
	set: Set,
	name: { ja: "サボネア" },
	illustrator: "Uta",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "砂漠などの 過酷な 環境を 好む。 体の 中に たくわえた 水で ３０日間 生きられる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つきさす" },
			damage: 50,
			cost: ["Grass", "Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523640,
				tcgplayer: 594308,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [331],
}

export default card
