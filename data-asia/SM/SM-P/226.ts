import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ザングース" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "ハブネークの においを かぐ だけで 全身の 体毛が 逆立つ。 鋭い ツメが 敵を 切り裂く。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ヘッドハント" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を上から6枚見て、その中にあるポケモンを好きなだけ、相手に見せてから、手札に加える。残りのカードはトラッシュする。" },
		},
		{
			name: { ja: "きりさく" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598303,
				cardmarket: 469714,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [335],
}

export default card
