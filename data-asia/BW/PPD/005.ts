import { Card } from "../../../interfaces"
import Set from "../PPD"

const card: Card = {
	set: Set,
	name: { ja: "リグレー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "５０年前 ＵＦＯが  墜落したと うわさされる  砂漠から やってきたと いわれる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "サイコショット" },
			damage: 30,
			cost: ["Psychic", "Psychic"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604928,
				cardmarket: 568175,
			},
		},
	],
	rarity: "None",
	dexId: [605],
}

export default card
