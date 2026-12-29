import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "トゲデマル",
		'zh-tw': "托戈德瑪爾"
	},

	illustrator: "Oswaldo KATO",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "みんなでころがる",
			'zh-tw': "一同滾動"
		},

		effect: {
			ja: "自分のベンチの、ワザ「みんなでころがる」を持つポケモンの数×20ダメージ。",
			'zh-tw': "造成自己的備戰區的，持有「一同滾動」招式的寶可夢的數量×20點傷害。"
		},

		damage: "20×",
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "ボールアタック",
			'zh-tw': "滾球攻擊"
		},

		damage: 50,
		cost: ["Metal", "Colorless", "Colorless"]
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
	description: { ja: "ピンチになると 体を 丸めて 背中の とげとげを 逆立てると でたらめに 電撃を 撃ちまくる。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588018,
				tcgplayer: 595893,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [777]
}

export default card