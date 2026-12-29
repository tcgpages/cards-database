import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ライチュウ",
		'zh-tw': "雷丘"
	},

	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ビッグスパーキング",
			'zh-tw': "大閃雷"
		},

		effect: {
			ja: "おたがいの場の「ポケモンV・GX」全員に、それぞれ50ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "雙方的場上的所有「寶可夢【V】・【GX】」各受到50點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Lightning"]
	}, {
		name: {
			ja: "10まんボルト",
			'zh-tw': "十萬伏特"
		},

		effect: {
			ja: "このポケモンについているエネルギーを、すべてトラッシュする。",
			'zh-tw': "將這隻寶可夢身上附加的能量全部丟棄。"
		},

		damage: 180,
		cost: ["Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "電気袋が 空っぽに なると しっぽを まっすぐ 立てて 空気中の 電気を 集める。" },
	evolveFrom: { ja: "ピカチュウ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587838,
				tcgplayer: 595674,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595675 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [26]
}

export default card