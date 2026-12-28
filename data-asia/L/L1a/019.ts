import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ヒトデマン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "よるになると からだの ちゅうしんが ひとの こどうと おなじリズムで ゆっくりと てんめつする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かいてんアタック" },
			damage: 20,
			cost: ["Water"],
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
				cardmarket: 669933,
				tcgplayer: 608021,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669933,
				tcgplayer: 608092,
			},
		},
	],
	rarity: "Common",
	dexId: [120],
}

export default card
