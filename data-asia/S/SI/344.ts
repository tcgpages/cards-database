import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ナマケロ",
		'zh-tw': "懶人獺"
	},

	illustrator: "OKACHEKE",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: {
		ja: "１日に 葉っぱを ３枚も 食べれば 満足で それ以外は ２０時間も 眠っている。",
		'zh-tw': "每天只要能吃上３片葉子就滿足了。 除此之外，牠還能睡上２０個小時。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ぶったらねる",
			'zh-tw': "揍人後睡覺"
		},

		effect: {
			ja: "このポケモンをねむりにする。",
			'zh-tw': "將這隻寶可夢【睡眠】。"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 588054,
				tcgplayer: 595938,
			},
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [287]
}

export default card