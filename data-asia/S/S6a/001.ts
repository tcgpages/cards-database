import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "カイロス",
		'zh-tw': "凱羅斯"
	},

	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: {
		ja: "たくましいが 寒さが 弱点。 夜に なると 木の葉の 中に 身体を 埋めて 眠る。",
		'zh-tw': "雖然很強壯，但弱點是怕冷。到了晚上就會把身體埋在樹葉堆裡睡覺。"
	},

	stage: "Basic",

	abilities: [{
		type: "Ability",

		name: {
			ja: "まんりきコーチ",
			'zh-tw': "虎鉗特訓"
		},

		effect: {
			ja: "このポケモンがいるかぎり、自分の「いちげき」のポケモンが使うワザのダメージは、相手のバトルポケモンの抵抗力を計算しない。",
			'zh-tw': "只要這隻寶可夢在場上，自己的「一擊」寶可夢使用招式的傷害，不計算對手的戰鬥寶可夢的抵抗力。"
		}
	}],

	attacks: [{
		name: {
			ja: "ちきゅうなげ",
			'zh-tw': "地球上投"
		},

		damage: 110,
		cost: ["Grass", "Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570464 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [127]
}

export default card