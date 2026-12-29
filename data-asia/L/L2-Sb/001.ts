import { Card } from "../../../interfaces"
import Set from "../L2-Sb"

const card: Card = {
	set: Set,
	name: { ja: "サワムラー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "れんぞくで キックを はなつうちに りょうあしは どんどん のびて にげだそうとする あいても けれる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "キック" },
			damage: 20,
			cost: ["Fighting"],
		},
		{
			name: { ja: "とびひざげり" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669084 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669084,
				tcgplayer: 611136,
			},
		},
	],
	rarity: "None",
	dexId: [106],
}

export default card
