import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ルアーモジュール",
		'zh-tw': "誘餌模組"
	},

	illustrator: "ORBITALLINK Inc.",
	category: "Trainer",

	effect: {
		ja: "おたがいのプレイヤーは、それぞれ自分の山札を上から3枚オモテにして、その中にあるポケモンをすべて、相手に見せて、手札に加える。残りのカードは山札にもどして切る。",
		'zh-tw': "雙方玩家各將自己的牌庫上方3張卡翻到正面，在給對手看過其中的所有寶可夢卡後，加入手牌。將剩餘卡放回牌庫並重洗。"
	},

	trainerType: "Item",
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576698 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card