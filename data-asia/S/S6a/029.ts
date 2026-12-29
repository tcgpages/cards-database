import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "マルマイン",
		'zh-tw': "頑皮雷彈"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: {
		ja: "あふれるほどの 電気エネルギーを 体内に ためこんでいるので 少しの 刺激で 爆発する。",
		'zh-tw': "因為體內儲存著多到快要滿出來的電能，所以稍微受點刺激就會爆炸。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ソニックブーム",
			'zh-tw': "音爆"
		},

		effect: {
			ja: "このワザのダメージは弱点・抵抗力を計算しない。",
			'zh-tw': "這個招式的傷害不計算弱點・抵抗力。"
		},

		damage: 40,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "だいばくはつ",
			'zh-tw': "大爆炸"
		},

		effect: {
			ja: "このポケモンにも90ダメージ。",
			'zh-tw': "這隻寶可夢也受到90點傷害。"
		},

		damage: 120,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	evolveFrom: { ja: "ビリリダマ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570492 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [101]
}

export default card