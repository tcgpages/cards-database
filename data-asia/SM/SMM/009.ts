import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "コスモッグ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 40,
	types: ["Psychic"],

	description: { ja: "頼りない ガス状の 身体は ちょっとの 風にも 流されるが 全然 気にして いない 様子。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はねる" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564672,
				tcgplayer: 596340,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [789],
}

export default card
