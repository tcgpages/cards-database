import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ヒメンカ",
		'zh-tw': "幼棉棉"
	},

	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "このは",
			'zh-tw': "樹葉"
		},

		damage: 10,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "そよ風で くるくる 回りながら 楽しそうに 歌う 愛らしさに 魅せられ 育てる 人が 多い。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587748,
				tcgplayer: 595564,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [829]
}

export default card