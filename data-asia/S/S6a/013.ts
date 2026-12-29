import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "マグカルゴ",
		'zh-tw': "熔岩蝸牛"
	},

	illustrator: "Eri Yamaki",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: {
		ja: "体は いつも 波打っていて 溶岩のように 熱い。 ときどき 殻から 火の粉が漏れる。",
		'zh-tw': "身體總是不斷起伏著，像熔岩一樣灼熱。會不時從殼裡冒出火花。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "いわおとし",
			'zh-tw': "落石"
		},

		damage: 40,
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "ボディスプラッシュ",
			'zh-tw': "身軀飛濺"
		},

		effect: {
			ja: "コインを3回投げ、ウラの数ぶん、このポケモンについているエネルギーを選び、トラッシュする。",
			'zh-tw': "擲3次硬幣，選擇與反面出現的次數相同數量的這隻寶可夢身上附加的能量，將其丟棄。"
		},

		damage: 150,
		cost: ["Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	evolveFrom: { ja: "マグマッグ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570476 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [219]
}

export default card