import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ガルーラGX" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 180,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "GX",

	attacks: [
		{
			name: { ja: "ぐるぐるパンチ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ヒステリックブロー" },
			damage: "80+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンがこんらんなら、80ダメージ追加。" },
		},
		{
			name: { ja: "ファミリーコンボGX" },
			damage: 150,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の山札を5枚引く。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598380,
				cardmarket: 470074,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [115],
}

export default card
