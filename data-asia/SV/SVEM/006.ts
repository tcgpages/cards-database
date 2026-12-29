import { Card } from "../../../interfaces"
import Set from "../SVEM"

const card: Card = {
	set: Set,

	name: {
		ja: "デオキシス",
		'zh-tw': "代歐奇希斯"
	},

	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: {
		ja: "宇宙ウイルスが 突然変異を  起こして ポケモンに なった。  オーロラの 近くに 現れる。",
		'zh-tw': "宇宙病毒發生突變後變成了寶可夢。 出現在極光的附近。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "サイコパンチ",
			'zh-tw': "精神拳"
		},

		damage: 30,
		cost: ["Psychic"]
	}, {
		name: {
			ja: "ゲノムスパイラル",
			'zh-tw': "基因螺旋"
		},

		effect: {
			ja: "このポケモンについているエネルギーをすべて、ベンチポケモンに好きなようにつけ替える。",
			'zh-tw': "將這隻寶可夢身上附加的所有能量卡，以任意方式改附於備戰寶可夢身上。"
		},

		damage: 120,
		cost: ["Psychic", "Psychic", "Psychic"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 734225,
				tcgplayer: 589003,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [386]
}

export default card