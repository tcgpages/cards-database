import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "サトシのキモリ" },
	illustrator: "2003 Pikachu Project",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加する。" },
		},
		{
			name: { ja: "しっぽではたく" },
			damage: 40,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613589,
				cardmarket: 571023,
			},
		},
	],
	rarity: "Promo",
	dexId: [252],
}

export default card
