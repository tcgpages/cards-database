import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ふかそうち",
		'zh-tw': "孵化器"
	},

	illustrator: "sadaji",
	category: "Trainer",

	effect: {
		ja: "コインを1回投げオモテなら、自分の山札からたねポケモンを1枚選び、ベンチに出す。そして山札を切る。ウラなら、この「ふかそうち」はトラッシュせずに、山札の下にもどす。",
		'zh-tw': "擲1次硬幣若為正面，則從自己的牌庫選擇1張【基礎】寶可夢卡，放置於備戰區。並且重洗牌庫。若為反面，則不丟棄這個「孵化器」，而是放回牌庫下方。"
	},

	trainerType: "Item",
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576690 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card