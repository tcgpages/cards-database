import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "カポエラー",
		'zh-tw': "戰舞郎"
	},

	illustrator: "ryoma uratsuka",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "かいてんドロー",
			'zh-tw': "迴轉抽出"
		},

		effect: {
			ja: "自分の山札を1枚引く。",
			'zh-tw': "從自己的牌庫抽出1張卡。"
		},

		damage: 20,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "せんぷうきゃく",
			'zh-tw': "旋風踢"
		},

		damage: 100,
		cost: ["Fighting", "Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "F",
	description: { ja: "くるくる 回って キックをはなつ。 高速で 回っていると そのまま 地面に 潜っていく。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587928,
				tcgplayer: 595783,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595784 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [237]
}

export default card