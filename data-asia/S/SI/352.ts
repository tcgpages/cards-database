import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ウォーグル",
		'zh-tw': "勇士雄鷹"
	},

	illustrator: "SATOSHI NAKAI",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ゆうもうなツメ",
			'zh-tw': "勇猛之爪"
		},

		effect: {
			ja: "相手のバトルポケモンが進化ポケモンなら、60ダメージ追加。",
			'zh-tw': "若對手的戰鬥寶可夢為進化寶可夢，則增加60點傷害。"
		},

		damage: "30+",
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ブレイブバード",
			'zh-tw': "勇鳥猛攻"
		},

		effect: {
			ja: "このポケモンにも50ダメージ。",
			'zh-tw': "這隻寶可夢也受到50點傷害。"
		},

		damage: 150,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "血の気が 多く 荒っぽいので ガラルの 運び屋の 座は アーマーガアに 奪われた。" },
	evolveFrom: { ja: "ワシボン" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588062,
				tcgplayer: 595949,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [628]
}

export default card