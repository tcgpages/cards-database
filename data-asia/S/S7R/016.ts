import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ヤクデ",
		'zh-tw': "燒火蚣"
	},

	illustrator: "Narumi Sato",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: {
		ja: "発熱した 体で 獲物を 締め上げる。 こんがり 焼けたら むしゃむしゃ いただくのだ。",
		'zh-tw': "會用滾燙的身體勒緊獵物，等到烤得恰到好處之時，就把牠們大口大口地吃掉。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "こがす",
			'zh-tw': "灼熱"
		},

		effect: {
			ja: "相手のバトルポケモンをやけどにする。",
			'zh-tw': "將對手的戰鬥寶可夢【灼傷】。"
		},

		cost: ["Fire"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569428 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [850]
}

export default card