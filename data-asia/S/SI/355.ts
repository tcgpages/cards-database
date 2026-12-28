import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ファイアロー",
		'zh-tw': "烈箭鷹"
	},

	illustrator: "Tika Matsuno",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],
	stage: "Stage2",

	attacks: [{
		name: {
			ja: "わしづかみ",
			'zh-tw': "緊抓"
		},

		effect: {
			ja: "次の相手の番、このワザを受けたポケモンは、にげられない。",
			'zh-tw': "在下個對手的回合，受到這個招式的寶可夢無法撤退。"
		},

		damage: 40,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ニトロダイブ",
			'zh-tw': "火藥奇襲"
		},

		effect: {
			ja: "このポケモンに炎エネルギーがついているなら、80ダメージ追加。",
			'zh-tw': "若這隻寶可夢身上附有【火】能量，則增加80點傷害。"
		},

		damage: "80+",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 0,
	regulationMark: "E",
	description: { ja: "とりポケモンが 主な 獲物。 急接近からの 力強い キックで 地面に 叩き落す。" },
	evolveFrom: { ja: "ヒノヤコマ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588065,
				tcgplayer: 595952,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [663]
}

export default card