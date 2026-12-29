import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ズバット",
		'zh-tw': "超音蝠"
	},

	illustrator: "Asako Ito",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "やみにかくれる",
			'zh-tw': "藏入黑暗"
		},

		effect: {
			ja: "このポケモンをベンチポケモンと入れ替える。",
			'zh-tw': "將這隻寶可夢與備戰寶可夢互換。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "スピードひこう",
			'zh-tw': "高速飛行"
		},

		damage: 20,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "日光を 浴びると ヤケドするほど 皮膚が 薄い。 寒くなると 群れて 身体を 寄せあい 暖めあうのだ。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587959,
				tcgplayer: 595817,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [41]
}

export default card