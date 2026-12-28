import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "れいかいのお面",
		'zh-tw': "靈界面具"
	},

	illustrator: "AYUMI ODASHIMA",
	category: "Trainer",

	effect: {
		ja: "このカードをつけているポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、相手は相手自身の手札を1枚選び、トラッシュする。",
		'zh-tw': "當附有這張卡的寶可夢在戰鬥場受到對手的寶可夢招式的傷害時，對手選擇對手自己的1張手牌，將其丟棄。"
	},

	trainerType: "Tool",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569473 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card