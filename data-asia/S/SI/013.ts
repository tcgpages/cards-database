import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "トロピウス",
		'zh-tw': "熱帶龍"
	},

	illustrator: "Oswaldo KATO",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "まきかえす",
			'zh-tw': "捲土重來"
		},

		effect: {
			ja: "前の相手の番に、ワザのダメージで、自分のポケモンがきぜつしていたなら、90ダメージ追加。",
			'zh-tw': "若在上個對手的回合，自己的寶可夢因招式的傷害而【氣絕】了，則增加90點傷害。"
		},

		damage: "30+",
		cost: ["Grass", "Colorless"]
	}, {
		name: {
			ja: "ソーラービーム",
			'zh-tw': "日光束"
		},

		damage: 100,
		cost: ["Grass", "Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "首の フサが 美味しくて 人気。 暖かい 土地には トロピウスを 育てる 牧場が たくさん。" },
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 587723 },
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595538 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [357]
}

export default card