import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "グレンアルマ",
		'zh-tw': "紅蓮鎧騎"
	},

	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: {
		ja: "多くの 武勲を 立てた 戦士の 鎧によって 進化した 姿。 忠誠心の 厚い ポケモン。",
		'zh-tw': "藉由立下眾多勛績的戰士所穿的鎧甲進化成的樣子。 是忠心耿耿的寶可夢。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "しゃくねつのよろい",
			'zh-tw': "灼熱鎧甲"
		},

		effect: {
			ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンをやけどにする。",
			'zh-tw': "這隻寶可夢在戰鬥場上受到對手的寶可夢招式的傷害時，將使用招式的寶可夢【灼傷】。"
		}
	}],

	attacks: [{
		name: {
			ja: "ばくねつほう",
			'zh-tw': "爆熱炮"
		},

		damage: 70,
		cost: ["Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	evolveFrom: { ja: "カルボウ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721033,
				tcgplayer: 588919,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [936]
}

export default card