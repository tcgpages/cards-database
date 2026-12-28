import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "アブリボン",
		'zh-tw': "蝶結萌虻"
	},

	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "トリックステップ",
			'zh-tw': "戲法舞步"
		},

		effect: {
			ja: "のぞむなら、相手のバトルポケモンについているエネルギーを1個選び、相手のベンチポケモンにつけ替える。",
			'zh-tw': "若希望，選擇1個對手的戰鬥寶可夢身上附加的能量，改附於對手的備戰寶可夢身上。"
		},

		damage: 30,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 0,
	regulationMark: "E",
	description: { ja: "雨に 濡れることが 大嫌い。 曇りがちな ガラル地方では 姿を めったに 拝めない。" },
	evolveFrom: { ja: "アブリー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587904,
				tcgplayer: 595754,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [743]
}

export default card