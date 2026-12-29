import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "サダイジャ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],

	description: { ja: "独特の とぐろの 巻き方は 砂袋の 砂を より 効率 よく 噴射 するため なのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "スナヘビ" },

	attacks: [
		{
			name: { ja: "とぐろをまく" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使うワザの、相手のバトルポケモンへのダメージは「＋120」される。" },
		},
		{
			name: { ja: "ロケットずつき" },
			damage: 100,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481974,
				tcgplayer: 594963,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [844],
}

export default card
