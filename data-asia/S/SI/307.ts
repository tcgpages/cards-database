import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "クレッフィ",
		'zh-tw': "鑰圈兒"
	},

	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "アンロック",
			'zh-tw': "解鎖"
		},

		effect: {
			ja: "自分の山札を2枚引く。",
			'zh-tw': "從自己的牌庫抽出2張卡。"
		},

		damage: 10,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "昔は 鉱山に 棲んでいたが エサの 鉱物が 減ってきたので 人里に 現れるようになった。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588017,
				tcgplayer: 595892,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [707]
}

export default card