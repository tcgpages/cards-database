import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "_のカイオーガ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いにしえのあめ" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "オーバーウェーブ" },
			damage: 40,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613920,
				cardmarket: 570946,
			},
		},
	],
	rarity: "Promo",
	dexId: [382],
}

export default card
