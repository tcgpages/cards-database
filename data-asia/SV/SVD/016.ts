import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ランプラー",
		'zh-tw': "燈火幽靈"
	},

	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: {
		ja: "ランプの ふりをして 町中に 潜む。 死期が 近い 人を 見つけると そっと 後を つける。",
		'zh-tw': "偽裝成燈的樣子藏身在城鎮裡。一旦發現了臨近死期的人， 便會悄悄地跟在後面。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ほのお",
			'zh-tw': "火焰"
		},

		damage: 20,
		cost: ["Fire"]
	}, {
		name: {
			ja: "さそうひのたま",
			'zh-tw': "誘導火球"
		},

		effect: {
			ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。その後、新しく出てきたポケモンに30ダメージ。",
			'zh-tw': "選擇1隻對手的備戰寶可夢，與戰鬥寶可夢互換。然後，新上場的寶可夢受到30點傷害。"
		},

		cost: ["Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	evolveFrom: { ja: "ヒトモシ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721028,
				tcgplayer: 588903,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [608]
}

export default card