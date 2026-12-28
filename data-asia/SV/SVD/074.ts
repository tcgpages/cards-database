import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ヤトウモリ",
		'zh-tw': "夜盜火蜥"
	},

	illustrator: "Shiburingaru",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: {
		ja: "獲物を 挑発して 狭い 岩場に 誘い込み フラフラになる 毒ガスを 吹きかけ 仕留めるのだ。",
		'zh-tw': "會挑釁獵物並引進狹窄的岩堆裡，接著噴出能造成 頭暈的毒瓦斯後奪其性命。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ガスでつつむ",
			'zh-tw': "瓦斯包圍"
		},

		damage: 10,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "ひっかく",
			'zh-tw': "抓"
		},

		damage: 30,
		cost: ["Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721132,
				tcgplayer: 588870,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [757]
}

export default card