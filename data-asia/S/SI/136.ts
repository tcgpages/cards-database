import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "デンリュウ",
		'zh-tw': "電龍"
	},

	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 160,
	types: ["Lightning"],
	stage: "Stage2",

	attacks: [{
		name: {
			ja: "でんきショック",
			'zh-tw': "電擊"
		},

		effect: {
			ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。",
			'zh-tw': "擲1次硬幣若為正面，則將對手的戰鬥寶可夢【麻痺】。"
		},

		damage: 50,
		cost: ["Lightning"]
	}, {
		name: {
			ja: "サーチライトテール",
			'zh-tw': "探照燈尾"
		},

		effect: {
			ja: "相手の手札を見て、その中にエネルギーがあるなら、90ダメージ追加。",
			'zh-tw': "查看對手的手牌，若其中有能量卡，則增加90點傷害。"
		},

		damage: "90+",
		cost: ["Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "シッポは 強く 明るく 輝く。 船乗りたちの 道しるべ として 昔から 大切に されてきた。" },
	evolveFrom: { ja: "モココ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587846,
				tcgplayer: 595683,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [181]
}

export default card