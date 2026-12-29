import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "パッチラゴンV",
		'zh-tw': "雷鳥龍V"
	},

	illustrator: "Ryota Murayama",
	category: "Pokemon",
	hp: 220,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "たいこのくちばし",
			'zh-tw': "遠古鳥嘴"
		},

		effect: {
			ja: "次の相手の番、このワザを受けたポケモンは、手札からエネルギーを出してつけられない。",
			'zh-tw': "在下個對手的回合，受到這個招式的寶可夢，無法從手牌使出並附上能量。"
		},

		damage: 30,
		cost: ["Lightning"]
	}, {
		name: {
			ja: "マウンテンスイング",
			'zh-tw': "山岳橫掃"
		},

		effect: {
			ja: "自分の山札を上から3枚トラッシュする。",
			'zh-tw': "將自己的牌庫上方3張卡丟棄。"
		},

		damage: 180,
		cost: ["Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587870,
				tcgplayer: 595716,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [880]
}

export default card