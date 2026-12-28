import { Card } from "../../../interfaces"
import Set from "../VS1"

const card: Card = {
	set: Set,
	name: { ja: "イツキのヤドキング" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "テレキネシス" },
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "相手の場のポケモン1匹に、「弱点・抵抗力」に関係なく、30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 554515,
				tcgplayer: 658356,
			},
		},
	],
	rarity: "Common",
	dexId: [199],
}

export default card
