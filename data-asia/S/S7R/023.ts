import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル ヒヒダルマ",
		'zh-tw': "伽勒爾 達摩狒狒"
	},

	illustrator: "SATOSHI NAKAI",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: {
		ja: "温厚な 性質で 力持ち。 頭の 雪玉を 一気に 凍らせて 頭突きを 繰りだす。",
		'zh-tw': "性情敦厚的大力士。會一口氣凍住頭上的雪球，然後用頭錘撞擊對手。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "こなゆき",
			'zh-tw': "細雪"
		},

		effect: {
			ja: "相手のバトルポケモンをねむりにする。",
			'zh-tw': "將對手的戰鬥寶可夢【睡眠】。"
		},

		damage: 30,
		cost: ["Water", "Colorless"]
	}, {
		name: {
			ja: "ダルマヘッド",
			'zh-tw': "達摩頭擊"
		},

		effect: {
			ja: "このワザは、このポケモンにダメカンがのっているなら、水エネルギー1個で使える。",
			'zh-tw': "若這隻寶可夢身上放置有傷害指示物，則這個招式只需要1個【水】能量即可使用。"
		},

		damage: 130,
		cost: ["Water", "Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	evolveFrom: { ja: "ガラル ダルマッカ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569435 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [555]
}

export default card