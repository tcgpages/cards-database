import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ドテッコツ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "鉄骨を 担いで 体を 鍛えている。 鍛えた 筋肉を 仲間と 見せ合い 自慢する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドッコラー" },

	attacks: [
		{
			name: { ja: "ビルドアップ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使うワザのダメージは「+20」される。" },
		},
		{
			name: { ja: "はたく" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569963,
				tcgplayer: 600858,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569963,
				tcgplayer: 600858,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [533],
}

export default card
