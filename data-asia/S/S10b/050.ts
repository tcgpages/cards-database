import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "カイリューVSTAR",
		'zh-tw': "快龍VSTAR"
	},

	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 280,
	types: ["Dragon"],
	stage: "VSTAR",

	attacks: [{
		name: {
			ja: "ギガインパクト",
			'zh-tw': "終極衝擊"
		},

		effect: {
			ja: "次の自分の番、このポケモンはワザが使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用招式。"
		},

		damage: 250,
		cost: ["Water", "Lightning", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "ドラゴニックスター",
			'zh-tw': "[VSTAR力量]龍之星星"
		},

		effect: {
			ja: "自分の山札を上から12枚見て、その中から水または雷エネルギーを好きなだけ選び、自分のポケモンに好きなようにつける。残りのカードは山札にもどして切る。［対戦中、自分はVSTARパワーを1回しか使えない。］",
			'zh-tw': "查看自己的牌庫上方12張卡，從其中選擇任意數量的【水】或者【雷】能量卡，以任意方式附於自己的寶可夢身上。將剩餘卡放回牌庫並重洗。[對戰中，己方只可使用1次【VSTAR】力量。]"
		},

		cost: ["Colorless"]
	}],

	retreat: 2,
	regulationMark: "F",
	evolveFrom: { ja: "カイリューV" },
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576687 },
			languages: ["ja"],
		},
	],
	rarity: "Holo Rare VSTAR",
	dexId: [149]
}

export default card