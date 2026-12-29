import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ヨクバリスex",
		'zh-tw': "藏飽栗鼠ex"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 260,
	types: ["Colorless"],
	stage: "Stage1",
	suffix: "EX",

	attacks: [{
		name: {
			ja: "ちょうよくばる",
			'zh-tw': "超貪心"
		},

		effect: {
			ja: "自分の山札を上から3枚見る。そのカードを手札に加える。または、そのカードをトラッシュし、自分の山札を3枚引く。",
			'zh-tw': "查看自己的牌庫上方3張卡。將那些卡加入手牌。或者將那些卡丟棄，從自己的牌庫抽出3張卡。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ずっこけローリング",
			'zh-tw': "滑落回轉"
		},

		effect: {
			ja: "次の自分の番、このポケモンは「ずっこけローリング」が使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用「滑落回轉」。"
		},

		damage: 210,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	evolveFrom: { ja: "ホシガリス" },
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 721158,
				tcgplayer: 588910,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [820]
}

export default card