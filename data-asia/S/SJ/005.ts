import { Card } from "../../../interfaces"
import Set from "../SJ"

const card: Card = {
	set: Set,

	name: {
		ja: "ダークライ",
		'zh-tw': "達克萊伊"
	},

	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: {
		ja: "人々を 深い 眠りに 誘い 夢を 見せる 能力を 持つ。 新月の 夜に 活動する。",
		'zh-tw': "有著引誘人們進入深層睡眠，並使其作夢的能力。 會在新月之夜活動。"
	},

	stage: "Basic",

	abilities: [{
		type: "Ability",

		name: {
			ja: "ダークガード",
			'zh-tw': "黑暗防守"
		},

		effect: {
			ja: "このポケモンに悪エネルギーがついているなら、このポケモンが受けるワザのダメージは「-20」される。",
			'zh-tw': "若這隻寶可夢身上附有【惡】能量，則這隻寶可夢受到招式的傷害「-20」點。"
		}
	}],

	attacks: [{
		name: {
			ja: "やみのらせん",
			'zh-tw': "暗之螺旋"
		},

		effect: {
			ja: "このポケモンについている悪エネルギーの数×20ダメージ追加。",
			'zh-tw': "增加這隻寶可夢身上附加的【惡】能量的數量×20點傷害。"
		},

		damage: "60+",
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 583217,
				tcgplayer: 594200,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [491]
}

export default card