import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "キモリ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "たまにすいとる" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、自分のダメージカウンターを1個とりのぞく。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613645,
				cardmarket: 571002,
			},
		},
	],
	rarity: "Promo",
	dexId: [252],
}

export default card
