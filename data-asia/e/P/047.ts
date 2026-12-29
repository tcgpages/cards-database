import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ルギア" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エアロブラスト" },
			damage: "30+",
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、「おもて」の数×20ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613714,
				cardmarket: 571237,
			},
		},
	],
	rarity: "Promo",
	dexId: [249],
}

export default card
