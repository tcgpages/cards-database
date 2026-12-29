import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ラルトス",
		'zh-tw': "拉魯拉絲"
	},

	illustrator: "Narumi Sato",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "あやしいひかり",
			'zh-tw': "奇異之光"
		},

		effect: {
			ja: "相手のバトルポケモンをこんらんにする。",
			'zh-tw': "將對手的戰鬥寶可夢【混亂】。"
		},

		cost: ["Psychic"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "赤いツノで 人や ポケモンの 温かな 気持ちを キャッチすると 全身が ほのかに 熱くなる。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587885,
				tcgplayer: 595734,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [280]
}

export default card