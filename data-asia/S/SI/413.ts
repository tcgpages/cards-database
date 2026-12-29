import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ラッキーエネルギー",
		'zh-tw': "幸運能量"
	},

	category: "Energy",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、無エネルギー1個ぶんとしてはたらく。\nこのカードをつけているポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、自分の山札を1枚引く。",
		'zh-tw': "只要這張卡附於寶可夢身上，視為提供1個【無】能量。 當附有這張卡的寶可夢在戰鬥場受到對手的寶可夢招式的傷害時，從自己的牌庫抽出1張卡。"
	},

	energyType: "Special",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588123,
				tcgplayer: 596032,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card