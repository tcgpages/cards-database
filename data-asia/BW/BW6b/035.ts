import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ドテッコツ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "鍛えあげた 筋肉の 持ち主。 鉄骨を たくみに 操って 一軒家を 解体してくれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドッコラー" },

	attacks: [
		{
			name: { ja: "ばくれつパンチ" },
			damage: "40+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加し、相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ぶちかます" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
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
				cardmarket: 568482,
				tcgplayer: 601668,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568482,
				tcgplayer: 601668,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [533],
}

export default card
