import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "トランセル",
		'zh-tw': "鐵甲蛹"
	},

	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "かたいからだ",
			'zh-tw': "堅硬身軀"
		},

		effect: {
			ja: "このポケモンが受けるワザのダメージは「-20」される。",
			'zh-tw': "這隻寶可夢受到招式的傷害「-20」點。"
		}
	}],

	attacks: [{
		name: {
			ja: "ぶつかる",
			'zh-tw': "衝撞"
		},

		damage: 10,
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	description: { ja: "硬い 殻に 包まれているが 中身は 軟らかいので 強い 攻撃には 耐えられない。" },
	evolveFrom: { ja: "キャタピー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587713,
				tcgplayer: 595525,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [11]
}

export default card