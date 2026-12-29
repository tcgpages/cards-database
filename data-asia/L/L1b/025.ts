import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "マリルリ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "みずあそびを するとき みずが はいってこないように ながい みみを まいている。" },
	stage: "Stage1",
	evolveFrom: { ja: "マリル" },

	attacks: [
		{
			name: { ja: "たきのぼり" },
			damage: 40,
			cost: ["Water", "Water"],
		},
		{
			name: { ja: "バブルこうせん" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670018,
				tcgplayer: 608260,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670018 },
		},
	],
	rarity: "Holo Rare",
	dexId: [184],
}

export default card
