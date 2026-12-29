import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "アブソル",
		'zh-tw': "阿勃梭魯"
	},

	illustrator: "Eri Yamaki",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひきずりだす",
			'zh-tw': "拖出"
		},

		effect: {
			ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。その後、新しく出てきたポケモンに30ダメージ。",
			'zh-tw': "選擇對手的1隻備戰寶可夢，與戰鬥寶可夢互換。然後，新上場的寶可夢受到30點傷害。"
		},

		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "きりさく",
			'zh-tw': "劈開"
		},

		damage: 80,
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "老人は わざわいポケモンと 呼び 忌み嫌うが 災害を 予知 する 力に 関心が 高まっている。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587977,
				tcgplayer: 595837,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595838 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [359]
}

export default card