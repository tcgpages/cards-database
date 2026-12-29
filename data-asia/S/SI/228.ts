import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "エルレイド",
		'zh-tw': "艾路雷朵"
	},

	illustrator: "NC Empire",
	category: "Pokemon",
	hp: 170,
	types: ["Fighting"],
	stage: "Stage2",

	attacks: [{
		name: {
			ja: "フェイント",
			'zh-tw': "佯攻"
		},

		effect: {
			ja: "このワザのダメージは抵抗力を計算しない。",
			'zh-tw': "這個招式的傷害不計算抵抗力。"
		},

		damage: 60,
		cost: ["Psychic"]
	}, {
		name: {
			ja: "ダイナブレード",
			'zh-tw': "力之利刃"
		},

		effect: {
			ja: "相手の場の「ポケモンV」の数×60ダメージ。",
			'zh-tw': "造成對手的場上的「寶可夢【V】」的數量×60點傷害。"
		},

		damage: "60×",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "助けを 求める 感情を 敏感に キャッチ。 相手の もとへ 馳せ参じ 加勢するぞ。" },
	evolveFrom: { ja: "キルリア" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587938,
				tcgplayer: 595794,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [475]
}

export default card