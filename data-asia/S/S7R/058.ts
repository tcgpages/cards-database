import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "トイキャッチャー",
		'zh-tw': "玩具捕捉器"
	},

	illustrator: "sadaji",
	category: "Trainer",

	effect: {
		ja: "相手のベンチの残りHPが「50」以下のポケモンを1匹選び、バトルポケモンと入れ替える。",
		'zh-tw': "選擇1隻對手備戰區剩餘HP為「50」以下的寶可夢，與戰鬥寶可夢互換。"
	},

	trainerType: "Item",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569470 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card