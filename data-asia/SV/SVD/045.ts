import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "タイカイデン",
		'zh-tw': "大電海燕"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: {
		ja: "のど袋を ふくらませて 電気を 増幅させる。 風に 乗って １日で ７００キロを 飛行する。",
		'zh-tw': "會膨脹喉囊來增強電力。可以乘著風在１天內 就飛上７００公里。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ちょくげきひこう",
			'zh-tw': "直擊飛行"
		},

		effect: {
			ja: "相手のポケモン1匹に、50ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻寶可夢受到50點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "サンダーブラスト",
			'zh-tw': "雷電爆破"
		},

		effect: {
			ja: "このポケモンについている雷エネルギーを1個選び、トラッシュする。",
			'zh-tw': "選擇1個這隻寶可夢身上附加的【雷】能量，將其丟棄。"
		},

		damage: 140,
		cost: ["Lightning", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "G",
	evolveFrom: { ja: "カイデン" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721060,
				tcgplayer: 588828,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [941]
}

export default card