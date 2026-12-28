import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "アリアドス",
		'zh-tw': "阿利多斯"
	},

	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: {
		ja: "糸を はいて 獲物を 捕らえる。 夜に なると 巣から 離れて 積極的に 狩りを するぞ。",
		'zh-tw': "會吐絲來捕捉獵物。每到夜晚就會離開巢穴，積極地展開狩獵。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "どくいとしばり",
			'zh-tw': "毒線束縛"
		},

		effect: {
			ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくとマヒにする。",
			'zh-tw': "擲1次硬幣若為正面，則將對手的戰鬥寶可夢【中毒】與【麻痺】。"
		},

		damage: 20,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "すいとる",
			'zh-tw': "吸取"
		},

		effect: {
			ja: "このポケモンのHPを「50」回復する。",
			'zh-tw': "將這隻寶可夢恢復「50」HP。"
		},

		damage: 50,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "F",
	evolveFrom: { ja: "イトマル" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576663 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [168]
}

export default card