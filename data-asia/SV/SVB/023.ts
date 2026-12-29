import { Card } from "../../../interfaces"
import Set from "../SVB"

const card: Card = {
	set: Set,

	name: {
		ja: "ヒガナの決意",
		'zh-tw': "希嘉娜的決心"
	},

	illustrator: "Taira Akitsu",
	category: "Trainer",

	effect: {
		ja: "このカードは、自分の手札を2枚トラッシュしなければ使えない。\n相手の場のポケモンの数ぶん、自分の山札を引く。",
		'zh-tw': "這張卡必須將自己的2張手牌丟棄才可使用。 從自己的牌庫抽出與對手的場上寶可夢相同數量的卡。"
	},

	trainerType: "Supporter",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 692834,
				tcgplayer: 588658,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card