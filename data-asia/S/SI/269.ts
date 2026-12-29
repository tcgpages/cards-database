import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ドクロッグ",
		'zh-tw': "毒骷蛙"
	},

	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "バッドポイズン",
			'zh-tw': "惡棍猛毒"
		},

		effect: {
			ja: "相手のバトルポケモンをどくにする。このどくでのせるダメカンの数は4個になる。",
			'zh-tw': "將對手的戰鬥寶可夢【中毒】。因這個【中毒】而放置的傷害指示物的數量改為4個。"
		},

		cost: ["Darkness"]
	}, {
		name: {
			ja: "マグナムパンチ",
			'zh-tw': "增量拳"
		},

		damage: 90,
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "獲物を しとめると ゲロゲロと 勝利の 雄叫びを あげる。 ガマゲロゲと 種として 近い。" },
	evolveFrom: { ja: "グレッグル" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587979,
				tcgplayer: 595840,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [454]
}

export default card