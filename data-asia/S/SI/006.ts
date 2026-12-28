import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "メガヤンマ",
		'zh-tw': "遠古巨蜓"
	},

	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "むしくい",
			'zh-tw': "蟲咬"
		},

		damage: 30,
		cost: ["Grass"]
	}, {
		name: {
			ja: "きゅうこうか",
			'zh-tw': "急降"
		},

		effect: {
			ja: "このポケモンにも30ダメージ。",
			'zh-tw': "這隻寶可夢也受到30點傷害。"
		},

		damage: 120,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 0,
	regulationMark: "E",
	description: { ja: "６本の 脚で 大人を 抱えて 楽々と 飛ぶ ことが できる。 尻尾の 羽で バランスを とる。" },
	evolveFrom: { ja: "ヤンヤンマ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587716,
				tcgplayer: 595529,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595530 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [469]
}

export default card