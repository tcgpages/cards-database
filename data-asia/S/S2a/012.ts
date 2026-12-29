import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "メラルバ" },
	illustrator: "Uta",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "炎を 使って 身を 守る。 昔の 人々は 太陽に 巣が あると 信じていた。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こがす" },
			cost: ["Fire"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570285 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [636],
}

export default card
