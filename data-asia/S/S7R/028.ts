import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "デンリュウ",
		'zh-tw': "電龍"
	},

	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 150,
	types: ["Lightning"],

	description: {
		ja: "シッポは 強く 明るく 輝く。 船乗りたちの 道しるべ として 昔から 大切に されてきた。",
		'zh-tw': "尾巴發出的耀眼光芒被船員們當成引路的路標，從過去就一直深受重視。"
	},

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

		damage: 40,
		cost: ["Lightning"]
	}, {
		name: {
			ja: "エレクトロクラッシュ",
			'zh-tw': "電子粉碎"
		},

		effect: {
			ja: "のぞむなら、このポケモンについている雷エネルギーを3個選び、トラッシュする。その場合、120ダメージ追加。",
			'zh-tw': "若希望，選擇3個這隻寶可夢身上附加的【雷】能量，將其丟棄。這個情況下，增加120點傷害。"
		},

		damage: "100+",
		cost: ["Lightning", "Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	evolveFrom: { ja: "モココ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569440 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [181]
}

export default card