import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "パウワウ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "ひょうざんで くらす ポケモン。 あたまの とがった でっぱりで こおりを わって うみを およぐ。" },
	stage: "Basic",
	level: 18,

	attacks: [
		{
			name: { ja: "いてつくずつき" },
			damage: 10,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699021,
				tcgplayer: 605795,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699021,
				tcgplayer: 605795,
			},
		},
	],
	rarity: "Common",
	dexId: [86],
}

export default card
