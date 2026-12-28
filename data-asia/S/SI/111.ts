import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "クレベース",
		'zh-tw': "冰岩怪"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "フロストバリア",
			'zh-tw': "冰霜屏障"
		},

		effect: {
			ja: "次の相手の番、このポケモンが受けるワザのダメージは「-30」される。",
			'zh-tw': "在下個對手的回合，這隻寶可夢受到招式的傷害「-30」點。"
		},

		damage: 80,
		cost: ["Water", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "ぶちかます",
			'zh-tw': "頭突"
		},

		damage: 140,
		cost: ["Water", "Water", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "E",
	description: { ja: "日中の 活動で 体の 亀裂は 深くなるが 一晩で 亀裂の ない 体に もどる。" },
	evolveFrom: { ja: "カチコール" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587821,
				tcgplayer: 595652,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [713]
}

export default card