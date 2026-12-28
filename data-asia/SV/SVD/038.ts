import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ジバコイル",
		'zh-tw': "自爆磁怪"
	},

	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 170,
	types: ["Lightning"],

	description: {
		ja: "怪電波を 発信しながら 空を 飛びまわり 未知の 電波を 受信 しているという。",
		'zh-tw': "據說會一邊發送怪異電波一邊在空中四處飛行， 接收未知的電波。"
	},

	stage: "Stage2",

	attacks: [{
		name: {
			ja: "マグネリジェクト",
			'zh-tw': "磁力抵制"
		},

		effect: {
			ja: "のぞむなら、相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］",
			'zh-tw': "若希望，將對手的戰鬥寶可夢與備戰寶可夢互換。[由對手選擇放置於戰鬥場的寶可夢。]"
		},

		damage: 50,
		cost: ["Lightning"]
	}, {
		name: {
			ja: "かみなり",
			'zh-tw': "打雷"
		},

		effect: {
			ja: "このポケモンにも30ダメージ。",
			'zh-tw': "這隻寶可夢也受到30點傷害。"
		},

		damage: 180,
		cost: ["Lightning", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	evolveFrom: { ja: "レアコイル" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721050,
				tcgplayer: 588924,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [462]
}

export default card