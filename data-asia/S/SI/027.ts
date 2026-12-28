import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "アギルダー",
		'zh-tw': "敏捷蟲"
	},

	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: {
		ja: "殻を 脱ぎ捨て 身軽に なった。 帯状の 粘膜を 体に 巻きつけ 乾燥を 防ぐ。",
		'zh-tw': "脫殼後變得更輕巧了。 為了防止乾燥，會將 帶狀的黏膜裹在身上。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ニンジャトルネード",
			'zh-tw': "忍者龍捲風"
		},

		effect: {
			ja: "この番、このポケモンがベンチからバトル場に出ていたなら、このワザは草エネルギー1個で使える。",
			'zh-tw': "在這個回合，若從備戰區將這隻寶可夢放置於戰鬥場，則這個招式只需要1個【草】能量即可使用。"
		},

		damage: 120,
		cost: ["Grass", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	evolveFrom: { ja: "チョボマキ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587737,
				tcgplayer: 595553,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [617]
}

export default card