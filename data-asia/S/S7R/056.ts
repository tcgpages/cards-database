import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "当たりつきアイス",
		'zh-tw': "可抽獎的冰棒"
	},

	illustrator: "inose yukie",
	category: "Trainer",

	effect: {
		ja: "自分のバトルポケモンのHPを「20」回復する。その後、コインを1回投げオモテなら、この「当たりつきアイス」はトラッシュせずに、手札にもどす。",
		'zh-tw': "將自己的戰鬥寶可夢恢復「20」HP。然後，擲1次硬幣若為正面，則不丟棄這張「可抽獎的冰棒」，而是放回手牌。"
	},

	trainerType: "Item",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569468 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card