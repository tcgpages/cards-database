import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "オーダイル" },
	illustrator: "Hiromichi Sugiyama",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "アリゲイツ" },

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ダブルクロー" },
			damage: "30+",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを2回投げ、「おもて」の数×20ダメージを追加する。" },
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
				tcgplayer: 613707,
				cardmarket: 571202,
			},
		},
	],
	rarity: "Promo",
	dexId: [160],
}

export default card
