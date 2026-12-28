import { Card } from "../../../interfaces"
import Set from "../SVEL"

const card: Card = {
	set: Set,

	name: {
		ja: "ブーバー",
		'zh-tw': "鴨嘴火獸"
	},

	illustrator: "miki kudo",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: {
		ja: "全身が つねに 燃えている。 火事を 起こす 原因の ひとつとして 恐れられる。",
		'zh-tw': "全身時時刻刻都在燃燒。人們認為牠是引起火災的 原因之一，非常畏懼牠。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "もってくる",
			'zh-tw': "呼喚"
		},

		effect: {
			ja: "自分の山札を1枚引く。",
			'zh-tw': "從自己的牌庫抽出1張卡。"
		},

		cost: ["Fire"]
	}, {
		name: {
			ja: "ひをはく",
			'zh-tw': "吐火"
		},

		damage: 40,
		cost: ["Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 734196,
				tcgplayer: 588978,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [126]
}

export default card