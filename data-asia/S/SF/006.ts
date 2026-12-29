import { Card } from "../../../interfaces"
import Set from "../SF"

const card: Card = {
	set: Set,
	name: { ja: "いちげきウーラオスV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "けたぐり" },
			damage: 30,
			cost: ["Fighting"],
		},
		{
			name: { ja: "ごうわんナックル" },
			damage: 180,
			cost: ["Fighting", "Fighting", "Fighting", "Fighting"],
			effect: { ja: "このワザのダメージは抵抗力を計算しない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 533952,
				tcgplayer: 596135,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [892],
}

export default card
