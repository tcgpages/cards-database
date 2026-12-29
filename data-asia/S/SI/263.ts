import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "バンギラスV",
		'zh-tw': "班基拉斯V"
	},

	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 230,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "やまなだれ",
			'zh-tw': "山崩"
		},

		effect: {
			ja: "相手の山札を上から2枚トラッシュする。",
			'zh-tw': "將對手的牌庫上方2張卡丟棄。"
		},

		damage: 60,
		cost: ["Darkness", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "いちげきクラッシュ",
			'zh-tw': "一擊粉碎"
		},

		effect: {
			ja: "自分の山札を上から4枚トラッシュする。",
			'zh-tw': "將自己的牌庫上方4張卡丟棄。"
		},

		damage: 240,
		cost: ["Darkness", "Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587973,
				tcgplayer: 595833,
			},
			languages: ["ja"],
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 595833 },
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [248]
}

export default card