import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ネンドール",
		'zh-tw': "念力土偶"
	},

	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "パワーシェア",
			'zh-tw': "力量平分"
		},

		effect: {
			ja: "自分の場のポケモンについているエネルギーの数が、相手の場のポケモンについているエネルギーの数と同じになるまで、自分のトラッシュから超エネルギーを選び、自分のポケモンに好きなようにつける。",
			'zh-tw': "從自己的棄牌區選擇【超】能量，以任意方式附於自己的寶可夢身上，直到自己的場上寶可夢身上附加的能量的數量，和對手的場上寶可夢身上附加的能量的數量相同為止。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "サイコショット",
			'zh-tw': "精神射擊"
		},

		damage: 100,
		cost: ["Psychic", "Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "古代人の 泥人形から 生まれたらしい。 念力を 使い 空中に 浮いて 移動する。" },
	evolveFrom: { ja: "ヤジロン" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587891,
				tcgplayer: 595740,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [344]
}

export default card