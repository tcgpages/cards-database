import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "ヤドン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ドわすれ" },
			cost: ["Psychic"],
		},
		{
			name: { ja: "しっぽでつく" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613638,
				cardmarket: 571046,
			},
		},
	],
	rarity: "Promo",
	dexId: [79],
}

export default card
