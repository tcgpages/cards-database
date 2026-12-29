import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "プリン" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "つぶらな ひとみを みつめていると ねむたくなるような ここちよい うたを うたいはじめる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さいみんはどう" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670044,
				tcgplayer: 608286,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670044 },
		},
	],
	rarity: "Common",
	dexId: [39],
}

export default card
