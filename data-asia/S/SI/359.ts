import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ジジーロンV",
		'zh-tw': "老翁龍V"
	},

	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 210,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "スパイクドロー",
			'zh-tw': "扣殺抽出"
		},

		effect: {
			ja: "自分の山札を2枚引く。",
			'zh-tw': "從自己的牌庫抽出2張卡。"
		},

		damage: 20,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "りゅうのはどう",
			'zh-tw': "龍之波動"
		},

		effect: {
			ja: "自分の山札を上から2枚トラッシュする。",
			'zh-tw': "將自己的牌庫上方2張卡丟棄。"
		},

		damage: 160,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588069,
				tcgplayer: 595957,
			},
			languages: ["ja"],
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 595957 },
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [780]
}

export default card