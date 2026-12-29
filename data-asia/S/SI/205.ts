import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "サンド",
		'zh-tw': "穿山鼠"
	},

	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ほりかえす",
			'zh-tw': "挖回"
		},

		effect: {
			ja: "自分の山札を上から1枚見て、もとにもどす。のぞむなら、そのカードをトラッシュする。",
			'zh-tw': "查看自己的牌庫上方1張卡，回復原樣。若希望，將那張卡丟棄。"
		},

		cost: ["Fighting"]
	}, {
		name: {
			ja: "みんなでころがる",
			'zh-tw': "一同滾動"
		},

		effect: {
			ja: "自分のベンチの、ワザ「みんなでころがる」を持つポケモンの数×20ダメージ。",
			'zh-tw': "造成自己的備戰區的，持有「一同滾動」招式的寶可夢的數量×20點傷害。"
		},

		damage: "20×",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "湿気で 皮膚が ふやけてくると 火山に 向かう。 地熱の 高い 地面に はりつき 乾かすのだ。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587915,
				tcgplayer: 595768,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [27]
}

export default card