import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ドテッコツ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "鍛えあげた 筋肉の 持ち主。 鉄骨を たくみに 操って 一軒家を 解体してくれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドッコラー" },

	attacks: [
		{
			name: { ja: "ぶんなぐる" },
			damage: "20+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
		{
			name: { ja: "アームハンマー" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "相手の山札を上から1枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564522,
				tcgplayer: 603110,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564522,
				tcgplayer: 603110,
			},
		},
	],
	rarity: "Common",
	dexId: [533],
}

export default card
