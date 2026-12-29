import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ワシボン",
		'zh-tw': "毛頭小鷹"
	},

	illustrator: "0313",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ふきとばし",
			'zh-tw': "吹飛"
		},

		effect: {
			ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］",
			'zh-tw': "將對手的戰鬥寶可夢與備戰寶可夢互換。[由對手選擇放置於戰鬥場的寶可夢。]"
		},

		damage: 10,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "硬い 木の実も 粉々に 砕く 握力。 喧嘩っ早く 誰にでも 勝負を 仕掛ける。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588061,
				tcgplayer: 595948,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [627]
}

export default card