import { Card } from "../../../interfaces"
import Set from "../KLD"

const card: Card = {
	set: Set,
	name: { ja: "ギアル" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 40,
	types: ["Metal"],

	description: { ja: "２つの 体は 組み合わせが 決まっている。 別の 体とは かみ合わずに 離れてしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とつげき" },
			damage: 30,
			cost: ["Metal", "Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604841,
				cardmarket: 568947,
			},
		},
	],
	rarity: "None",
	dexId: [599],
}

export default card
