import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ポケストップ",
		'zh-tw': "寶可補給站"
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分の山札を上から3枚トラッシュしてよい。その場合、その中にあるグッズをすべて、相手に見せて、手札に加える。",
		'zh-tw': "雙方玩家在每個自己的回合時，可使用1次，可將自己的牌庫上方3張卡丟棄。這個情況下，在給對手看過其中的所有物品卡後，加入手牌。"
	},

	trainerType: "Stadium",
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576720 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card