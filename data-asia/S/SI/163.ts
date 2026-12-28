import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル ギャロップV",
		'zh-tw': "伽勒爾 烈焰馬V"
	},

	illustrator: "Saki Hayashiro",
	category: "Pokemon",
	hp: 210,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "リブラホーン",
			'zh-tw': "天秤角擊"
		},

		effect: {
			ja: "相手のポケモン1匹に、そのポケモンの残りHPが「100」になるように、ダメカンをのせる。",
			'zh-tw': "在對手的1隻寶可夢身上放置傷害指示物直到那隻寶可夢的剩餘HP變為「100」為止。"
		},

		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "サイコキネシス",
			'zh-tw': "精神強念"
		},

		effect: {
			ja: "相手のバトルポケモンについているエネルギーの数×30ダメージ追加。",
			'zh-tw': "增加對手的戰鬥寶可夢身上附加的能量的數量×30點傷害。"
		},

		damage: "60+",
		cost: ["Psychic", "Psychic"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587873,
				tcgplayer: 595719,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [78]
}

export default card