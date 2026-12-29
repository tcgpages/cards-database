import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "ドリームボール",
		'zh-tw': "夢境球"
	},

	illustrator: "Ryo Ueda",
	category: "Trainer",

	effect: {
		ja: "このカードは、ウラになっている自分のサイドからこのカードをとったとき、手札に加える前に使う。\n自分の山札からポケモンを1枚選び、ベンチに出す。そして山札を切る。",
		'zh-tw': "從自己的反面朝上的獎賞卡中獲得這張卡時，這張卡在加入手牌前使用。 從自己的牌庫選擇1張寶可夢卡，放置於備戰區。並且重洗牌庫。"
	},

	trainerType: "Item",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570524 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card