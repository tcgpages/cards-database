import { Card } from "../../../interfaces"
import Set from "../SVAM"

const card: Card = {
	set: Set,

	name: {
		ja: "イシヘンジン",
		'zh-tw': "巨石丁",
		th: "อิชิเฮนจิน",
		id: "Stonjourner"
	},

	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: {
		ja: "体の 岩石の 成分は 生息地から 遠く 離れた 土地の 岩盤と 一致した。",
		'zh-tw': "在距離牠棲息地很遠的地方，有岩盤和牠 身體的岩石成分一致。",
		th: "ส่วนประกอบของหินในร่างกายนั้นตรงกับพื้นหินของแผ่นดินที่อยู่ห่างไกลจากถิ่นที่อยู่",
		id: "Komponen batu dari tubuh Stonjourner cocok dengan batuan dasar yang berada di daerah jauh dari habitatnya."
	},

	stage: "Basic",

	abilities: [{
		type: "Ability",

		name: {
			ja: "かたいからだ",
			'zh-tw': "堅硬身軀",
			th: "ร่างแข็งแกร่ง",
			id: "Tubuh Keras"
		},

		effect: {
			ja: "このポケモンが受けるワザのダメージは「-20」される。",
			'zh-tw': "這隻寶可夢受到招式的傷害「-20」點。",
			th: "แดเมจของท่าต่อสู้ที่โปเกมอนนี้จะได้รับจะถูก [-20]",
			id: "Kerusakan akibat serangan yang diterima Pokémon ini berkurang sejumlah 20."
		}
	}],

	attacks: [{
		name: {
			ja: "メガトンキック",
			'zh-tw': "百萬噸重踢",
			th: "เมกะตันคิก",
			id: "Tendangan Megaton"
		},

		damage: 100,
		cost: ["Fighting", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 692881 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [874]
}

export default card