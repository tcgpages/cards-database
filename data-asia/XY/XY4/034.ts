import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "メガゲンガーEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Psychic"],
	stage: "MEGA",
	evolveFrom: { ja: "ゲンガーEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ファントムゲート" },
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手の場のポケモンが持っているワザを1つ選び、このワザとして使う。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563992,
				tcgplayer: 603570,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563992 },
		},
	],
	rarity: "Double rare",
	dexId: [94],
}

export default card
