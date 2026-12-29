import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ヤクデ",
		'zh-tw': "燒火蚣"
	},

	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "やきこがす",
			'zh-tw': "灼燒"
		},

		effect: {
			ja: "相手のバトルポケモンをやけどにする。",
			'zh-tw': "將對手的戰鬥寶可夢【灼傷】。"
		},

		damage: 20,
		cost: ["Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "発熱した 体で 獲物を 締め上げる。 こんがり 焼けたら むしゃむしゃ いただくのだ。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587784,
				tcgplayer: 595606,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [850]
}

export default card