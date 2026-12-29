import { Card } from "../../../interfaces"
import Set from "../SVC"

const card: Card = {
	set: Set,

	name: {
		ja: "コイル",
		'zh-tw': "小磁怪"
	},

	illustrator: "ryoma uratsuka",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: {
		ja: "左右にある ユニットから だす 電磁波で 重力を さえぎって 空に 浮かぶのだ。",
		'zh-tw': "從左右兩邊的組件發出的電磁波能阻礙重力，使牠浮在空中。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "マグネチャージ",
			'zh-tw': "磁力蓄電"
		},

		effect: {
			ja: "自分のトラッシュから「基本雷エネルギー」を2枚まで選び、ベンチポケモン1匹につける。",
			'zh-tw': "從自己的棄牌區選擇最多2張「基本【雷】能量」卡，附於1隻備戰寶可夢身上。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "スピードボール",
			'zh-tw': "高速球"
		},

		damage: 20,
		cost: ["Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 702902,
				tcgplayer: 588683,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [81]
}

export default card