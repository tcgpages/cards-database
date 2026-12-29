import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "エビワラー",
		'zh-tw': "快拳郎"
	},

	illustrator: "Uta",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: {
		ja: "空気をも 切り裂く パンチ。 だが ３分間 攻撃すると ひと休み したくなるらしい。",
		'zh-tw': "打出的拳擊甚至能劈開空氣。 但連續攻擊３分鐘後， 牠似乎就會想休息一下。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "クリーンヒット",
			'zh-tw': "俐落一擊"
		},

		effect: {
			ja: "相手のバトルポケモンが進化ポケモンなら、50ダメージ追加。",
			'zh-tw': "若對手的戰鬥寶可夢為進化寶可夢，則增加50點傷害。"
		},

		damage: "20+",
		cost: ["Fighting"]
	}, {
		name: {
			ja: "だんがんストレート",
			'zh-tw': "槍彈直擊"
		},

		effect: {
			ja: "このワザのダメージは抵抗力を計算しない。",
			'zh-tw': "這個招式的傷害不計算抵抗力。"
		},

		damage: 40,
		cost: ["Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587926,
				tcgplayer: 595781,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [107]
}

export default card