import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ネイティ",
		'zh-tw': "天然雀"
	},

	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: {
		ja: "器用に 木の幹を 駆け登る。 枝先に できた 新しい 木の芽を 好んで ついばむ。",
		'zh-tw': "能夠靈巧地跳上樹幹。喜歡在枝頭上啄食新長出來的嫩芽。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひとやすみ",
			'zh-tw': "小憩"
		},

		effect: {
			ja: "このポケモンのHPを「20」回復する。",
			'zh-tw': "將這隻寶可夢恢復「20」HP。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "つつく",
			'zh-tw': "啄"
		},

		damage: 20,
		cost: ["Psychic", "Colorless"]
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
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576714 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [177]
}

export default card