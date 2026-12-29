import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "シュシュプ" },
	illustrator: "ryoma uratsuka",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "体内の におい袋で においを  つくる ポケモン。 エサが 変わると  つくられる においも 変わる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ようせいのかぜ" },
			damage: 20,
			cost: ["Psychic"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801286,
				tcgplayer: 630202,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [682],
}

export default card
