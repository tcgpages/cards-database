import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "スナバァ",
		'zh-tw': "沙丘娃"
	},

	illustrator: "KIYOTAKA OSHIYAMA",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: {
		ja: "砂遊びで 作った 砂山は 帰るとき 壊さないと 魂が 宿り スナバァに なるかもしれない。",
		'zh-tw': "玩沙時堆成的沙山如果沒有在回家時破壞掉，就有可能被靈魂附上而變成沙丘娃。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "しんどう",
			'zh-tw': "震動"
		},

		damage: 10,
		cost: ["Psychic"]
	}, {
		name: {
			ja: "ホロウショット",
			'zh-tw': "陰森射擊"
		},

		damage: 30,
		cost: ["Psychic", "Psychic"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 3,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570505 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [769]
}

export default card