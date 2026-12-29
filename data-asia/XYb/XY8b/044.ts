import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ドータクン" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 110,
	types: ["Metal"],

	description: { ja: "ドータクンに 祈りを ささげると 雨が 降り 作物を 育てると 古代の 人々は 信じていた。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドーミラー" },

	attacks: [
		{
			name: { ja: "ダメージぞうふく" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ダメカンがのっている相手のポケモン全員に、ダメカンをそれぞれ3個ずつのせる。" },
		},
		{
			name: { ja: "はねとばす" },
			damage: "70+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563427,
				tcgplayer: 604064,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563427 },
		},
	],
	rarity: "Uncommon",
	dexId: [437],
}

export default card
