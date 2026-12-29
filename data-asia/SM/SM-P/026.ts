import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "マケンカニ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "なぐり過ぎで ハサミは よく もげるが すぐに 生える。 ハサミの 中味は 少ないが コクがあって うまいぞ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "パンチ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "クラブハンマー" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598103,
				cardmarket: 468499,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [739],
}

export default card
