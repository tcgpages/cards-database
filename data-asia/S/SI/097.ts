import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "サメハダー",
		'zh-tw': "巨牙鯊"
	},

	illustrator: "Kazuma Koda",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ちょうはつ",
			'zh-tw': "挑釁"
		},

		effect: {
			ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。",
			'zh-tw': "選擇1隻對手的備戰寶可夢，與戰鬥寶可夢互換。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ジェットバイト",
			'zh-tw': "噴射啃咬"
		},

		effect: {
			ja: "次の自分の番、このポケモンはワザが使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用招式。"
		},

		damage: 120,
		cost: ["Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "おしりの 穴から 飲み込んだ 海水を 噴き出し 泳ぐ。 血の 匂いには とても 敏感。" },
	evolveFrom: { ja: "キバニア" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587807,
				tcgplayer: 595634,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [319]
}

export default card