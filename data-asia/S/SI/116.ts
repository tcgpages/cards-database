import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "メッソン",
		'zh-tw': "淚眼蜥"
	},

	illustrator: "Yuu Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: {
		ja: "皮膚の 色は 濡れると 変わる。 カモフラージュ されたかの ように 姿が 見えなく なるのだ。",
		'zh-tw': "皮膚在濕掉時會變色， 彷彿像是隱身了一樣， 誰都看不見牠的身影。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "どんどんよぶ",
			'zh-tw': "連連召喚"
		},

		effect: {
			ja: "自分の山札から「れんげき」のたねポケモンを3枚まで選び、ベンチに出す。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇最多3張「連擊」【基礎】寶可夢卡，放置於備戰區。並且重洗牌庫。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ダブルスピン",
			'zh-tw': "雙重旋轉"
		},

		effect: {
			ja: "コインを2回投げ、オモテの数×20ダメージ。",
			'zh-tw': "擲2次硬幣，造成正面出現的次數×20點傷害。"
		},

		damage: "20×",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587826,
				tcgplayer: 595658,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [816]
}

export default card