import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ヤナップ",
		'zh-tw': "花椰猴"
	},

	illustrator: "Nagomi Nijo",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: {
		ja: "木の実を 探すのが 上手で あちこちで 集めて 仲間に 分け与える 優しさを 持つ。",
		'zh-tw': "擅長尋找樹果，有著四處收集樹果與夥伴分享的體貼之心。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひっかく",
			'zh-tw': "抓"
		},

		damage: 20,
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569417 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [511]
}

export default card