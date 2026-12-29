import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "パルスワン",
		'zh-tw': "逐電犬"
	},

	illustrator: "chibi",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "おいつめる",
			'zh-tw': "窮追不捨"
		},

		effect: {
			ja: "次の相手の番、このワザを受けたポケモンは、にげられない。",
			'zh-tw': "在下個對手的回合，受到這個招式的寶可夢無法撤退。"
		},

		damage: 30,
		cost: ["Lightning"]
	}, {
		name: {
			ja: "まけんきスパーク",
			'zh-tw': "不服輸電光"
		},

		effect: {
			ja: "このワザは、このポケモンにダメカンがのっているなら、雷エネルギー1個で使える。",
			'zh-tw': "若這隻寶可夢身上放置有傷害指示物，則這個招式只需要1個【雷】能量即可使用。"
		},

		damage: 130,
		cost: ["Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "電気の 力で 脚力を 増強。 トップスピードは 時速 ９０キロを 軽く 超える。" },
	evolveFrom: { ja: "ワンパチ" },
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 587864 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [836]
}

export default card