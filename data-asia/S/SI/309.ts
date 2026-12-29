import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "アーマーガアV",
		'zh-tw': "鋼鎧鴉V"
	},

	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 210,
	types: ["Metal"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "わしづかみ",
			'zh-tw': "緊抓"
		},

		effect: {
			ja: "次の相手の番、このワザを受けたポケモンは、にげられない。",
			'zh-tw': "在下個對手的回合，受到這個招式的寶可夢無法撤退。"
		},

		damage: 30,
		cost: ["Metal"]
	}, {
		name: {
			ja: "スカイハリケーン",
			'zh-tw': "天空颶風"
		},

		effect: {
			ja: "次の自分の番、このポケモンは「スカイハリケーン」が使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用「天空颶風」。"
		},

		damage: 190,
		cost: ["Metal", "Metal", "Colorless"]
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
				cardmarket: 588019,
				tcgplayer: 595894,
			},
			languages: ["ja"],
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 595894 },
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [823]
}

export default card