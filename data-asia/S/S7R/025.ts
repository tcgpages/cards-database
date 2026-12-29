import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ヨワシ",
		'zh-tw': "弱丁魚"
	},

	illustrator: "Teeziro",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],

	description: {
		ja: "危険を 感じると 目が 潤む。 涙の 光りが シグナルとなって たくさんの 仲間が 集まるのだ。",
		'zh-tw': "感覺到危險時眼睛就會變得濕潤。眼淚的光亮會成為召集夥伴的信號，讓許多的弱丁魚聚在一起。"
	},

	stage: "Basic",

	abilities: [{
		type: "Ability",

		name: {
			ja: "むれのちから",
			'zh-tw': "群聚之力"
		},

		effect: {
			ja: "このポケモンに水エネルギーが3個以上ついているなら、このポケモンの最大HPは「150」大きくなる。",
			'zh-tw': "若這隻寶可夢身上附有3個以上【水】能量，則這隻寶可夢的最大HP增加「150」。"
		}
	}],

	attacks: [{
		name: {
			ja: "ぎょぐんでっぽう",
			'zh-tw': "魚群槍"
		},

		effect: {
			ja: "このポケモンについている基本エネルギーの数×30ダメージ追加。",
			'zh-tw': "增加這隻寶可夢身上附加的基本能量的數量×30點傷害。"
		},

		damage: "30+",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569437 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [746]
}

export default card