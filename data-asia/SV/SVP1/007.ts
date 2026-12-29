import { Card } from "../../../interfaces"
import Set from "../SVP1"

const card: Card = {
	set: Set,

	name: {
		ja: "ハカドッグex",
		'zh-tw': "墓揚犬ex"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 260,
	types: ["Psychic"],
	stage: "Stage1",
	suffix: "EX",

	attacks: [{
		name: {
			ja: "かじりつく",
			'zh-tw': "咬緊"
		},

		effect: {
			ja: "次の相手の番、このワザを受けたポケモンは、にげられない。",
			'zh-tw': "在下個對手的回合，受到這個招式的寶可夢無法撤退。"
		},

		damage: 30,
		cost: ["Psychic"]
	}, {
		name: {
			ja: "おはかまいり",
			'zh-tw': "掃墓"
		},

		effect: {
			ja: "自分のトラッシュにある超ポケモンの枚数×10ダメージ追加。",
			'zh-tw': "增加自己的棄牌區的【超】寶可夢卡的張數×10點傷害。"
		},

		damage: "160+",
		cost: ["Psychic", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 3,
	regulationMark: "G",
	evolveFrom: { ja: "ボチ" },
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 708468,
				tcgplayer: 588693,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [972]
}

export default card