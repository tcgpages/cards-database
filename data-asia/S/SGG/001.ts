import { Card } from "../../../interfaces"
import Set from "../SGG"

const card: Card = {
	set: Set,
	name: { ja: "ゲンガーV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "くろいまどろみ" },
			damage: 40,
			cost: ["Darkness", "Darkness"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ペインバースト" },
			damage: 190,
			cost: ["Darkness", "Darkness", "Darkness"],
			effect: { ja: "このポケモンに、ダメカンを3個のせる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564238,
				tcgplayer: 593912,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [94],
}

export default card
