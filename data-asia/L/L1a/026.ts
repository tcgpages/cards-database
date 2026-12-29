import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ハリーセン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "ぜんしんの どくばりを とばすため 10リットルの みずを いっきに のみこみ からだを ふくらませる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "うざいはり" },
			damage: 30,
			cost: ["Water", "Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくにする。ウラならマヒにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669940,
				tcgplayer: 608028,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669940 },
		},
	],
	rarity: "Uncommon",
	dexId: [211],
}

export default card
