import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "クチート",
		'zh-tw': "大嘴娃"
	},

	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: {
		ja: "鋼の ツノが 変形して できた 大きな アゴで 相手に がぶりと 噛みつくのだ。",
		'zh-tw': "大嘴娃能用自己那由鋼角 變化而成的巨大顎部 將對手一口緊緊咬住。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "まんりきばさみ",
			'zh-tw': "虎鉗剪"
		},

		effect: {
			ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。",
			'zh-tw': "擲1次硬幣若為正面，則將對手的戰鬥寶可夢【麻痺】。"
		},

		damage: 20,
		cost: ["Metal"]
	}, {
		name: {
			ja: "ぶちぬく",
			'zh-tw': "打穿"
		},

		effect: {
			ja: "このワザのダメージは、弱点・抵抗力と、相手のバトルポケモンにかかっている効果を計算しない。",
			'zh-tw': "這個招式的傷害不計算弱點・抵抗力、對手的戰鬥寶可夢身上的附加效果。"
		},

		damage: 100,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588005,
				tcgplayer: 595878,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [303]
}

export default card