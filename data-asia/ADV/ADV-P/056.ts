import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "コダック" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 40,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あわ" },
			damage: 10,
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "あやしいひかり" },
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613635,
				cardmarket: 571043,
			},
		},
	],
	rarity: "Promo",
	dexId: [54],
}

export default card
