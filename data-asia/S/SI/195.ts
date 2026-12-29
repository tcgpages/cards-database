import { Card } from "../../../interfaces"
import Set from "../SI"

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
	description: { ja: "砂遊びで 作った 砂山は 帰るとき 壊さないと 魂が 宿り スナバァに なるかもしれない。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587905,
				tcgplayer: 595755,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [769]
}

export default card