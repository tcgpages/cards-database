import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ドレディア",
		'zh-tw': "裙兒小姐"
	},

	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "フラフラフラワー",
			'zh-tw': "搖晃鮮花"
		},

		effect: {
			ja: "コインを1回投げオモテなら、相手のバトルポケモンをねむりにする。ウラなら、相手のバトルポケモンをこんらんにする。",
			'zh-tw': "擲1次硬幣若為正面，則將對手的戰鬥寶可夢【睡眠】。若為反面，則將對手的戰鬥寶可夢【混亂】。"
		},

		damage: 70,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "美しいので 他の ポケモンに 好かれる。 頭の花は 手入れを 怠ると すぐに 腐って 枯れる。" },
	evolveFrom: { ja: "チュリネ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587732,
				tcgplayer: 595547,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [549]
}

export default card