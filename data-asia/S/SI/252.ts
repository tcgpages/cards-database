import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル ヤドラン",
		'zh-tw': "伽勒爾 呆殼獸"
	},

	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 130,
	types: ["Darkness"],

	description: {
		ja: "噛みついている シェルダーの ベロを 握ると 巻貝の 先端から 猛毒の 液体を 撃ちだす。",
		'zh-tw': "當牠捏住咬著自己的大舌貝的舌頭，螺旋狀的貝殼尖端就會 噴射出有劇毒的液體。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "とびちるどく",
			'zh-tw': "噴濺毒"
		},

		effect: {
			ja: "おたがいのバトルポケモンを、それぞれどくにする。",
			'zh-tw': "將雙方的戰鬥寶可夢【中毒】。"
		},

		cost: ["Darkness"]
	}, {
		name: {
			ja: "ヒステリックハンマー",
			'zh-tw': "歇斯底里之錘"
		},

		effect: {
			ja: "このポケモンが特殊状態なら、120ダメージ追加。",
			'zh-tw': "若這隻寶可夢處於特殊狀態，則增加120點傷害。"
		},

		damage: "100+",
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	evolveFrom: { ja: "ガラル ヤドン" },
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 587962 },
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595821 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [80]
}

export default card