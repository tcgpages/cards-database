import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "キテルグマ",
		'zh-tw': "穿著熊"
	},

	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: {
		ja: "格闘家 顔負けの 技で 仕留めた 獲物を 両脇に 抱えて すみかへ 持ち帰る。",
		'zh-tw': "會用令格鬥家都無地自容的技術把逮住的獵物夾在腋下，帶回自己的住處。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ぐるぐるパンチ",
			'zh-tw': "轉轉拳"
		},

		effect: {
			ja: "相手のバトルポケモンをこんらんにする。",
			'zh-tw': "將對手的戰鬥寶可夢【混亂】。"
		},

		damage: 40,
		cost: ["Fighting", "Colorless"]
	}, {
		name: {
			ja: "かいりき",
			'zh-tw': "怪力"
		},

		damage: 130,
		cost: ["Fighting", "Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	evolveFrom: { ja: "ヌイコグマ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569453 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [760]
}

export default card