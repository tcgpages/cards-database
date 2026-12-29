import { Card } from "../../../interfaces"
import Set from "../BGS"

const card: Card = {
	set: Set,
	name: { ja: "ドテッコツ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "鉄骨を 担いで 体を 鍛えている。 鍛えた 筋肉を 仲間と 見せ合い 自慢する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドッコラー" },

	attacks: [
		{
			name: { ja: "けたぐり" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "こうてつスイング" },
			damage: "60×",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604907,
				cardmarket: 569318,
			},
		},
	],
	rarity: "None",
	dexId: [533],
}

export default card
