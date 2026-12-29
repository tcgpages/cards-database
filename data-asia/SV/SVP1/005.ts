import { Card } from "../../../interfaces"
import Set from "../SVP1"

const card: Card = {
	set: Set,

	name: {
		ja: "パーモットex",
		'zh-tw': "巴布土撥ex"
	},

	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 300,
	types: ["Lightning"],
	stage: "Stage2",
	suffix: "EX",

	attacks: [{
		name: {
			ja: "エレキック",
			'zh-tw': "電氣踢"
		},

		damage: 60,
		cost: ["Lightning"]
	}, {
		name: {
			ja: "いなずまストライク",
			'zh-tw': "閃電強襲"
		},

		effect: {
			ja: "このポケモンについている雷エネルギーを2個トラッシュし、相手のポケモン1匹に、220ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "將2個這隻寶可夢身上附加的【雷】能量丟棄，對手的1隻寶可夢受到220點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Lightning", "Lightning"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 0,
	regulationMark: "G",
	evolveFrom: { ja: "パモット" },
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 708466,
				tcgplayer: 588692,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [923]
}

export default card