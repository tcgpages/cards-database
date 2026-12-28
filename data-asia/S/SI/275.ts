import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ホイーガ",
		'zh-tw': "車輪毬"
	},

	illustrator: "hatachu",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "どくばり",
			'zh-tw': "毒針"
		},

		effect: {
			ja: "相手のバトルポケモンをどくにする。",
			'zh-tw': "將對手的戰鬥寶可夢【中毒】。"
		},

		damage: 20,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "ころがりタックル",
			'zh-tw': "滾動衝撞"
		},

		damage: 50,
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	description: { ja: "普段は 動かないが 襲われると 高速 回転して 走り回り 体当たりで 反撃するのだ。" },
	evolveFrom: { ja: "フシデ" },
	variants: [
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 587985,
				tcgplayer: 595851,
			},
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [544]
}

export default card