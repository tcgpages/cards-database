import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ハーデリア",
		'zh-tw': "哈約克"
	},

	illustrator: "Kariya",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: {
		ja: "体を 覆う 黒い 毛は ぶ厚く 弾力が ある。 するどい キバも 弾き返すぞ。",
		'zh-tw': "覆蓋身體的黑色體毛既厚實又有彈性，就連 銳利的獠牙也會被反彈。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "うしろげり",
			'zh-tw': "後踢"
		},

		damage: 30,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ぶちかます",
			'zh-tw': "頭突"
		},

		damage: 50,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	evolveFrom: { ja: "ヨーテリー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721153,
				tcgplayer: 588915,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [507]
}

export default card